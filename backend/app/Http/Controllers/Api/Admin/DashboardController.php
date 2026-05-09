<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\ContactMessage;
use App\Models\Product;
use App\Models\WholesaleRequest;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'data' => [
                'products' => Product::count(),
                'lowStock' => Product::where('stock_status', 'low-stock')->count(),
                'categories' => Category::count(),
                'brands' => Brand::count(),
                'contactMessages' => ContactMessage::count(),
                'wholesaleRequests' => WholesaleRequest::count(),
            ],
        ]);
    }
}
