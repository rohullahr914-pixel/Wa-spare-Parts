<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class WaSparePartsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_login_uses_seeded_business_email(): void
    {
        $this->seed();

        $response = $this->postJson('/api/admin/login', [
            'email' => 'nasrullah0201@icloud.com',
            'password' => 'ChangeMeDevOnly!2026',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('data.user.email', 'nasrullah0201@icloud.com')
            ->assertJsonStructure(['data' => ['token', 'user' => ['id', 'name', 'email', 'role', 'isAdmin']]]);
    }

    public function test_site_settings_contain_real_business_information(): void
    {
        $this->seed();

        $this->getJson('/api/site-settings')
            ->assertOk()
            ->assertJsonPath('data.site_name', 'WA Spare Parts')
            ->assertJsonPath('data.email', 'nasrullah0201@icloud.com')
            ->assertJsonPath('data.whatsapp_number', '0601111314923')
            ->assertJsonPath('data.shipping_coverage', 'All Malaysia')
            ->assertJsonPath('data.country', 'Malaysia')
            ->assertJsonPath('data.city', 'Kuala Lumpur');
    }

    public function test_product_crud_and_image_upload_work(): void
    {
        Storage::fake('public');
        $this->seed();

        $token = $this->adminToken();
        $category = Category::query()->firstOrFail();
        $brand = Brand::query()->firstOrFail();

        $createResponse = $this->withToken($token)->post('/api/admin/products', [
            'name' => 'Test Alternator Assembly',
            'sku' => 'WA-TEST-9001',
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'description' => 'Replacement alternator assembly for testing product management.',
            'specifications' => json_encode(['Warranty' => '12 months']),
            'price_rm' => 550,
            'price_usd' => 118,
            'stock_status' => 'in-stock',
            'quantity' => 7,
            'featured' => '1',
            'bestseller' => '0',
            'status' => 'active',
            'car_models' => 'Toyota Vios, Honda City',
            'images' => [$this->fakeUploadedPng('alternator.png')],
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('data.name', 'Test Alternator Assembly')
            ->assertJsonPath('data.sku', 'WA-TEST-9001')
            ->assertJsonCount(1, 'data.imageRecords');

        $productId = $createResponse->json('data.id');
        $firstImagePath = $createResponse->json('data.imageRecords.0.imagePath');
        Storage::disk('public')->assertExists($firstImagePath);

        $uploadResponse = $this->withToken($token)->post("/api/admin/products/{$productId}/images", [
            'images' => [$this->fakeUploadedPng('alternator-extra.png')],
        ]);

        $uploadResponse
            ->assertCreated()
            ->assertJsonCount(2, 'data.imageRecords');

        $updateResponse = $this->withToken($token)->post("/api/admin/products/{$productId}", [
            'name' => 'Updated Alternator Assembly',
            'sku' => 'WA-TEST-9001',
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'description' => 'Updated test product description.',
            'specifications' => json_encode(['Warranty' => '18 months']),
            'price_rm' => 575,
            'price_usd' => 123,
            'stock_status' => 'low-stock',
            'quantity' => 3,
            'featured' => '0',
            'bestseller' => '1',
            'status' => 'active',
            'car_models' => 'Toyota Vios',
        ]);

        $updateResponse
            ->assertOk()
            ->assertJsonPath('data.name', 'Updated Alternator Assembly')
            ->assertJsonPath('data.stockStatus', 'low-stock')
            ->assertJsonPath('data.quantity', 3);

        $this->withToken($token)->deleteJson("/api/admin/products/{$productId}")
            ->assertOk()
            ->assertJsonPath('message', 'Product deleted.');

        $this->assertDatabaseMissing('products', ['sku' => 'WA-TEST-9001']);
    }

    public function test_contact_form_submission_workflow(): void
    {
        $response = $this->postJson('/api/contact-messages', [
            'name' => 'Customer Test',
            'email' => 'customer@example.com',
            'phone' => '0601111314923',
            'subject' => 'Product availability',
            'message' => 'Please confirm stock and shipping across Malaysia.',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('data.name', 'Customer Test')
            ->assertJsonPath('data.status', 'new');

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'customer@example.com',
            'status' => 'new',
        ]);
    }

    public function test_wholesale_form_submission_workflow(): void
    {
        $response = $this->postJson('/api/wholesale-requests', [
            'company_name' => 'Test Workshop Sdn Bhd',
            'contact_name' => 'Procurement Lead',
            'phone' => '0601111314923',
            'email' => 'wholesale@example.com',
            'product_need' => 'Brake pads and oil filters',
            'quantity' => 50,
            'message' => 'Please quote with Malaysia shipping.',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('data.companyName', 'Test Workshop Sdn Bhd')
            ->assertJsonPath('data.status', 'new');

        $this->assertDatabaseHas('wholesale_requests', [
            'company_name' => 'Test Workshop Sdn Bhd',
            'quantity' => 50,
            'status' => 'new',
        ]);
    }

    private function adminToken(): string
    {
        return $this->postJson('/api/admin/login', [
            'email' => 'nasrullah0201@icloud.com',
            'password' => 'ChangeMeDevOnly!2026',
        ])->json('data.token');
    }

    private function fakeUploadedPng(string $name): UploadedFile
    {
        $path = tempnam(sys_get_temp_dir(), 'wa-spare-parts-upload-');

        file_put_contents(
            $path,
            base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==')
        );

        return new UploadedFile($path, $name, 'image/png', null, true);
    }
}
