<?php

use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProductImageController;
use App\Http\Controllers\Api\SiteSettingController;
use App\Http\Controllers\Api\WholesaleRequestController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/brands', [BrandController::class, 'index']);
Route::get('/site-settings', [SiteSettingController::class, 'index']);
Route::post('/contact-messages', [ContactMessageController::class, 'store']);
Route::post('/wholesale-requests', [WholesaleRequestController::class, 'store']);

Route::prefix('admin')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/dashboard', DashboardController::class);

        Route::get('/products', [ProductController::class, 'adminIndex']);
        Route::post('/products', [ProductController::class, 'store']);
        Route::get('/products/{product}', [ProductController::class, 'adminShow']);
        Route::put('/products/{product}', [ProductController::class, 'update']);
        Route::post('/products/{product}', [ProductController::class, 'update']);
        Route::delete('/products/{product}', [ProductController::class, 'destroy']);
        Route::post('/products/{product}/images', [ProductImageController::class, 'store']);
        Route::delete('/product-images/{productImage}', [ProductImageController::class, 'destroy']);

        Route::get('/categories', [CategoryController::class, 'adminIndex']);
        Route::post('/categories', [CategoryController::class, 'store']);
        Route::put('/categories/{category}', [CategoryController::class, 'update']);
        Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);

        Route::get('/brands', [BrandController::class, 'adminIndex']);
        Route::post('/brands', [BrandController::class, 'store']);
        Route::put('/brands/{brand}', [BrandController::class, 'update']);
        Route::delete('/brands/{brand}', [BrandController::class, 'destroy']);

        Route::get('/contact-messages', [ContactMessageController::class, 'adminIndex']);
        Route::put('/contact-messages/{contactMessage}', [ContactMessageController::class, 'update']);

        Route::get('/wholesale-requests', [WholesaleRequestController::class, 'adminIndex']);
        Route::put('/wholesale-requests/{wholesaleRequest}', [WholesaleRequestController::class, 'update']);

        Route::get('/site-settings', [SiteSettingController::class, 'index']);
        Route::put('/site-settings', [SiteSettingController::class, 'update']);
    });
});
