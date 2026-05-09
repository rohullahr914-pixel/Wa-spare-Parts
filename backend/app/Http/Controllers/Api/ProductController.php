<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\CarModel;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    use TransformsApiModels;

    public function index(Request $request): JsonResponse
    {
        $products = Product::query()
            ->with(['category', 'brand', 'images', 'carModels'])
            ->where('status', 'active')
            ->when($request->filled('category'), fn (Builder $query) => $query->whereRelation('category', 'slug', (string) $request->string('category')))
            ->when($request->filled('brand'), fn (Builder $query) => $query->whereRelation('brand', 'slug', (string) $request->string('brand')))
            ->latest()
            ->get();

        return response()->json([
            'data' => $products->map(fn (Product $product) => $this->productPayload($product))->values(),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::query()
            ->with(['category', 'brand', 'images', 'carModels'])
            ->where('slug', $slug)
            ->where('status', 'active')
            ->firstOrFail();

        return response()->json([
            'data' => $this->productPayload($product),
        ]);
    }

    public function adminIndex(): JsonResponse
    {
        $products = Product::query()
            ->with(['category', 'brand', 'images', 'carModels'])
            ->latest()
            ->get();

        return response()->json([
            'data' => $products->map(fn (Product $product) => $this->productPayload($product))->values(),
        ]);
    }

    public function adminShow(Product $product): JsonResponse
    {
        return response()->json([
            'data' => $this->productPayload($product->load(['category', 'brand', 'images', 'carModels'])),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $payload = $this->validateProduct($request);

        $product = DB::transaction(function () use ($request, $payload) {
            $product = Product::create($payload);
            $this->syncCarModels($product, $request->input('car_models', []));
            $this->storeImages($product, $request);

            ActivityLog::create([
                'user_id' => $request->user()?->id,
                'action' => 'product_created',
                'description' => "Created product {$product->sku}.",
            ]);

            return $product;
        });

        return response()->json([
            'data' => $this->productPayload($product->fresh(['category', 'brand', 'images', 'carModels'])),
        ], 201);
    }

    public function update(Request $request, Product $product): JsonResponse
    {
        $payload = $this->validateProduct($request, $product);

        DB::transaction(function () use ($request, $product, $payload) {
            $product->update($payload);
            $this->syncCarModels($product, $request->input('car_models', []));

            if ($request->boolean('replace_images')) {
                $this->deleteImages($product);
            }

            $this->storeImages($product, $request);

            ActivityLog::create([
                'user_id' => $request->user()?->id,
                'action' => 'product_updated',
                'description' => "Updated product {$product->sku}.",
            ]);
        });

        return response()->json([
            'data' => $this->productPayload($product->fresh(['category', 'brand', 'images', 'carModels'])),
        ]);
    }

    public function destroy(Request $request, Product $product): JsonResponse
    {
        DB::transaction(function () use ($request, $product) {
            $sku = $product->sku;
            $this->deleteImages($product);
            $product->delete();

            ActivityLog::create([
                'user_id' => $request->user()?->id,
                'action' => 'product_deleted',
                'description' => "Deleted product {$sku}.",
            ]);
        });

        return response()->json([
            'message' => 'Product deleted.',
        ]);
    }

    private function validateProduct(Request $request, ?Product $product = null): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('products', 'slug')->ignore($product?->id)],
            'sku' => ['required', 'string', 'max:255', Rule::unique('products', 'sku')->ignore($product?->id)],
            'category_id' => ['nullable', 'exists:categories,id'],
            'brand_id' => ['nullable', 'exists:brands,id'],
            'description' => ['nullable', 'string'],
            'specifications' => ['nullable'],
            'price_rm' => ['required', 'numeric', 'min:0'],
            'price_usd' => ['nullable', 'numeric', 'min:0'],
            'stock_status' => ['required', Rule::in(['in-stock', 'low-stock', 'out-of-stock', 'preorder'])],
            'quantity' => ['nullable', 'integer', 'min:0'],
            'featured' => ['nullable', 'boolean'],
            'bestseller' => ['nullable', 'boolean'],
            'status' => ['nullable', Rule::in(['active', 'draft', 'archived'])],
            'car_models' => ['nullable'],
            'images' => ['nullable', 'array'],
            'images.*' => ['file', 'image', 'max:5120'],
            'image_urls' => ['nullable'],
            'replace_images' => ['nullable', 'boolean'],
        ]);

        $baseSlug = filled($validated['slug'] ?? null) ? $validated['slug'] : Str::slug($validated['name']);
        $validated['slug'] = $this->uniqueSlug($baseSlug, $product?->id);
        $validated['specifications'] = $this->normalizeSpecifications($request->input('specifications'));
        $validated['category_id'] = ($validated['category_id'] ?? null) ?: null;
        $validated['brand_id'] = ($validated['brand_id'] ?? null) ?: null;
        $validated['price_usd'] = $validated['price_usd'] ?? 0;
        $validated['quantity'] = $validated['quantity'] ?? 0;
        $validated['featured'] = $request->boolean('featured');
        $validated['bestseller'] = $request->boolean('bestseller');
        $validated['status'] = $validated['status'] ?? 'active';

        return Arr::only($validated, [
            'name',
            'slug',
            'sku',
            'category_id',
            'brand_id',
            'description',
            'specifications',
            'price_rm',
            'price_usd',
            'stock_status',
            'quantity',
            'featured',
            'bestseller',
            'status',
        ]);
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = Str::slug($slug) ?: Str::random(8);
        $candidate = $base;
        $suffix = 2;

        while (Product::where('slug', $candidate)->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))->exists()) {
            $candidate = "{$base}-{$suffix}";
            $suffix++;
        }

        return $candidate;
    }

    private function normalizeSpecifications(mixed $specifications): array
    {
        if (is_array($specifications)) {
            return $specifications;
        }

        if (is_string($specifications) && trim($specifications) !== '') {
            $decoded = json_decode($specifications, true);

            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                return $decoded;
            }
        }

        return [];
    }

    private function syncCarModels(Product $product, mixed $models): void
    {
        if (is_string($models)) {
            $models = array_filter(array_map('trim', explode(',', $models)));
        }

        if (! is_array($models)) {
            $models = [];
        }

        $modelIds = collect($models)
            ->filter(fn ($value) => filled($value))
            ->map(function ($value) {
                if (is_numeric($value) && CarModel::whereKey($value)->exists()) {
                    return (int) $value;
                }

                $name = is_array($value) ? trim(($value['make'] ?? '').' '.($value['model'] ?? '')) : trim((string) $value);
                $parts = preg_split('/\s+/', $name, 2);
                $make = $parts[0] ?? $name;
                $model = $parts[1] ?? '';

                return CarModel::firstOrCreate([
                    'make' => $make,
                    'model' => $model,
                    'year_from' => null,
                    'year_to' => null,
                ])->id;
            })
            ->values()
            ->all();

        $product->carModels()->sync($modelIds);
    }

    private function storeImages(Product $product, Request $request): void
    {
        $nextOrder = (int) $product->images()->max('sort_order') + 1;

        foreach ($request->file('images', []) as $image) {
            $path = $image->store('products', 'public');
            $product->images()->create([
                'image_path' => $path,
                'alt_text' => $product->name,
                'sort_order' => $nextOrder++,
            ]);
        }

        $urls = $request->input('image_urls', []);

        if (is_string($urls)) {
            $urls = array_filter(array_map('trim', explode(',', $urls)));
        }

        foreach (is_array($urls) ? $urls : [] as $url) {
            $product->images()->create([
                'image_path' => trim((string) $url),
                'alt_text' => $product->name,
                'sort_order' => $nextOrder++,
            ]);
        }
    }

    private function deleteImages(Product $product): void
    {
        $product->loadMissing('images');

        foreach ($product->images as $image) {
            if (! Str::startsWith($image->image_path, ['http://', 'https://', '/'])) {
                Storage::disk('public')->delete($image->image_path);
            }
        }

        $product->images()->delete();
    }
}
