<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => SiteSetting::query()->pluck('value', 'key'),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $settings = $request->validate([
            'settings' => ['required', 'array'],
            'settings.*' => ['nullable'],
        ])['settings'];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => is_array($value) ? json_encode($value) : $value]);
        }

        return $this->index();
    }
}
