<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{
    use TransformsApiModels;

    public function index(): JsonResponse
    {
        $categories = Category::query()
            ->withCount('products')
            ->where('status', 'active')
            ->orderBy('name')
            ->get();

        return response()->json([
            'data' => $categories->map(fn (Category $category) => $this->categoryPayload($category))->values(),
        ]);
    }

    public function adminIndex(): JsonResponse
    {
        $categories = Category::query()
            ->withCount('products')
            ->orderBy('name')
            ->get();

        return response()->json([
            'data' => $categories->map(fn (Category $category) => $this->categoryPayload($category))->values(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $category = Category::create($this->validatedPayload($request));

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'category_created',
            'description' => "Created category {$category->name}.",
        ]);

        return response()->json([
            'data' => $this->categoryPayload($category->loadCount('products')),
        ], 201);
    }

    public function update(Request $request, Category $category): JsonResponse
    {
        $category->update($this->validatedPayload($request, $category));

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'category_updated',
            'description' => "Updated category {$category->name}.",
        ]);

        return response()->json([
            'data' => $this->categoryPayload($category->loadCount('products')),
        ]);
    }

    public function destroy(Request $request, Category $category): JsonResponse
    {
        $name = $category->name;
        $category->delete();

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'category_deleted',
            'description' => "Deleted category {$name}.",
        ]);

        return response()->json([
            'message' => 'Category deleted.',
        ]);
    }

    private function validatedPayload(Request $request, ?Category $category = null): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('categories', 'slug')->ignore($category?->id)],
            'image' => ['nullable', 'string', 'max:2048'],
            'description' => ['nullable', 'string'],
            'status' => ['nullable', Rule::in(['active', 'draft', 'archived'])],
        ]);

        $validated['slug'] = $this->uniqueSlug(filled($validated['slug'] ?? null) ? $validated['slug'] : Str::slug($validated['name']), $category?->id);
        $validated['status'] = $validated['status'] ?? 'active';

        return $validated;
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = Str::slug($slug) ?: Str::random(8);
        $candidate = $base;
        $suffix = 2;

        while (Category::where('slug', $candidate)->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))->exists()) {
            $candidate = "{$base}-{$suffix}";
            $suffix++;
        }

        return $candidate;
    }
}
