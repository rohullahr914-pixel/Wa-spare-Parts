<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Brand;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class BrandController extends Controller
{
    use TransformsApiModels;

    public function index(): JsonResponse
    {
        $brands = Brand::query()
            ->withCount('products')
            ->where('status', 'active')
            ->orderBy('name')
            ->get();

        return response()->json([
            'data' => $brands->map(fn (Brand $brand) => $this->brandPayload($brand))->values(),
        ]);
    }

    public function adminIndex(): JsonResponse
    {
        $brands = Brand::query()
            ->withCount('products')
            ->orderBy('name')
            ->get();

        return response()->json([
            'data' => $brands->map(fn (Brand $brand) => $this->brandPayload($brand))->values(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $brand = Brand::create($this->validatedPayload($request));

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'brand_created',
            'description' => "Created brand {$brand->name}.",
        ]);

        return response()->json([
            'data' => $this->brandPayload($brand->loadCount('products')),
        ], 201);
    }

    public function update(Request $request, Brand $brand): JsonResponse
    {
        $brand->update($this->validatedPayload($request, $brand));

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'brand_updated',
            'description' => "Updated brand {$brand->name}.",
        ]);

        return response()->json([
            'data' => $this->brandPayload($brand->loadCount('products')),
        ]);
    }

    public function destroy(Request $request, Brand $brand): JsonResponse
    {
        $name = $brand->name;
        $brand->delete();

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'brand_deleted',
            'description' => "Deleted brand {$name}.",
        ]);

        return response()->json([
            'message' => 'Brand deleted.',
        ]);
    }

    private function validatedPayload(Request $request, ?Brand $brand = null): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('brands', 'slug')->ignore($brand?->id)],
            'logo' => ['nullable', 'string', 'max:2048'],
            'status' => ['nullable', Rule::in(['active', 'draft', 'archived'])],
        ]);

        $validated['slug'] = $this->uniqueSlug(filled($validated['slug'] ?? null) ? $validated['slug'] : Str::slug($validated['name']), $brand?->id);
        $validated['status'] = $validated['status'] ?? 'active';

        return $validated;
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = Str::slug($slug) ?: Str::random(8);
        $candidate = $base;
        $suffix = 2;

        while (Brand::where('slug', $candidate)->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))->exists()) {
            $candidate = "{$base}-{$suffix}";
            $suffix++;
        }

        return $candidate;
    }
}
