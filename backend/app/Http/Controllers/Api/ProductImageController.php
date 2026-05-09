<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\TransformsApiModels;
use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductImageController extends Controller
{
    use TransformsApiModels;

    public function store(Request $request, Product $product): JsonResponse
    {
        $request->validate([
            'images' => ['required', 'array'],
            'images.*' => ['file', 'image', 'max:5120'],
        ]);

        $nextOrder = (int) $product->images()->max('sort_order') + 1;

        foreach ($request->file('images', []) as $image) {
            $product->images()->create([
                'image_path' => $image->store('products', 'public'),
                'alt_text' => $product->name,
                'sort_order' => $nextOrder++,
            ]);
        }

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'product_images_uploaded',
            'description' => "Uploaded images for {$product->sku}.",
        ]);

        return response()->json([
            'data' => $this->productPayload($product->fresh(['category', 'brand', 'images', 'carModels'])),
        ], 201);
    }

    public function destroy(Request $request, ProductImage $productImage): JsonResponse
    {
        if (! Str::startsWith($productImage->image_path, ['http://', 'https://', '/'])) {
            Storage::disk('public')->delete($productImage->image_path);
        }

        $productImage->delete();

        ActivityLog::create([
            'user_id' => $request->user()?->id,
            'action' => 'product_image_deleted',
            'description' => 'Deleted product image.',
        ]);

        return response()->json([
            'message' => 'Product image deleted.',
        ]);
    }
}
