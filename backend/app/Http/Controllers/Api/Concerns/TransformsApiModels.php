<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Models\Brand;
use App\Models\Category;
use App\Models\ContactMessage;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\User;
use App\Models\WholesaleRequest;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

trait TransformsApiModels
{
    protected function productPayload(Product $product): array
    {
        $product->loadMissing(['brand', 'category', 'images', 'carModels']);

        return [
            'id' => (string) $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'sku' => $product->sku,
            'categoryId' => $product->category_id ? (string) $product->category_id : '',
            'brandId' => $product->brand_id ? (string) $product->brand_id : '',
            'category' => $product->category ? $this->categoryPayload($product->category) : null,
            'brand' => $product->brand ? $this->brandPayload($product->brand) : null,
            'carModels' => $product->carModels
                ->map(fn ($model) => trim($model->make.' '.$model->model))
                ->values()
                ->all(),
            'description' => $product->description ?? '',
            'specifications' => $product->specifications ?? [],
            'priceRM' => (float) $product->price_rm,
            'priceUSD' => (float) $product->price_usd,
            'stockStatus' => $product->stock_status,
            'quantity' => (int) $product->quantity,
            'images' => $product->images
                ->map(fn (ProductImage $image) => $this->imageUrl($image->image_path))
                ->values()
                ->all(),
            'imageRecords' => $product->images
                ->map(fn (ProductImage $image) => [
                    'id' => (string) $image->id,
                    'productId' => (string) $image->product_id,
                    'imagePath' => $image->image_path,
                    'url' => $this->imageUrl($image->image_path),
                    'altText' => $image->alt_text,
                    'sortOrder' => (int) $image->sort_order,
                ])
                ->values()
                ->all(),
            'featured' => (bool) $product->featured,
            'bestseller' => (bool) $product->bestseller,
            'status' => $product->status,
            'createdAt' => optional($product->created_at)->toISOString(),
            'updatedAt' => optional($product->updated_at)->toISOString(),
        ];
    }

    protected function categoryPayload(Category $category): array
    {
        return [
            'id' => (string) $category->id,
            'name' => $category->name,
            'slug' => $category->slug,
            'image' => $category->image ?? '',
            'description' => $category->description ?? '',
            'status' => $category->status,
            'productCount' => (int) ($category->products_count ?? 0),
        ];
    }

    protected function brandPayload(Brand $brand): array
    {
        return [
            'id' => (string) $brand->id,
            'name' => $brand->name,
            'slug' => $brand->slug,
            'logo' => $brand->logo ?? '',
            'status' => $brand->status,
            'productCount' => (int) ($brand->products_count ?? 0),
        ];
    }

    protected function contactMessagePayload(ContactMessage $message): array
    {
        return [
            'id' => (string) $message->id,
            'name' => $message->name,
            'email' => $message->email ?? '',
            'phone' => $message->phone ?? '',
            'subject' => $message->subject ?? '',
            'message' => $message->message,
            'status' => $message->status,
            'createdAt' => optional($message->created_at)->toISOString(),
            'updatedAt' => optional($message->updated_at)->toISOString(),
        ];
    }

    protected function wholesaleRequestPayload(WholesaleRequest $request): array
    {
        return [
            'id' => (string) $request->id,
            'companyName' => $request->company_name,
            'contactName' => $request->contact_name,
            'phone' => $request->phone,
            'email' => $request->email ?? '',
            'productNeed' => $request->product_need,
            'quantity' => (int) $request->quantity,
            'message' => $request->message ?? '',
            'status' => $request->status,
            'createdAt' => optional($request->created_at)->toISOString(),
            'updatedAt' => optional($request->updated_at)->toISOString(),
        ];
    }

    protected function userPayload(User $user): array
    {
        return [
            'id' => (string) $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'isAdmin' => (bool) $user->is_admin,
        ];
    }

    protected function imageUrl(?string $path): string
    {
        if (! $path) {
            return '';
        }

        if (Str::startsWith($path, ['http://', 'https://', '/'])) {
            return $path;
        }

        if (app()->environment(['local', 'testing']) && request()?->getHost()) {
            return rtrim(request()->getSchemeAndHttpHost(), '/').'/storage/'.ltrim($path, '/');
        }

        return Storage::disk('public')->url($path);
    }
}
