<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\CarModel;
use App\Models\Category;
use App\Models\Product;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminEmail = env('ADMIN_SEED_EMAIL', 'nasrullah0201@icloud.com');
        $adminPassword = env('ADMIN_SEED_PASSWORD', 'ChangeMeDevOnly!2026');

        User::where('email', 'admin@waspareparts.test')
            ->where('is_admin', true)
            ->delete();

        User::updateOrCreate(
            ['email' => $adminEmail],
            [
                'name' => 'WA Spare Parts Admin',
                'password' => Hash::make($adminPassword),
                'role' => 'owner',
                'is_admin' => true,
                'email_verified_at' => now(),
            ],
        );

        $categories = collect([
            ['name' => 'Engine Parts', 'slug' => 'engine-parts', 'image' => 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80', 'description' => 'Engine service parts, mounts, ignition, pumps, and performance-critical replacement items.'],
            ['name' => 'Brake System', 'slug' => 'brake-system', 'image' => 'https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=1200&q=80', 'description' => 'Brake pads, rotors, fluids, and hydraulic parts for reliable stopping power.'],
            ['name' => 'Filters', 'slug' => 'filters', 'image' => 'https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1e?auto=format&fit=crop&w=1200&q=80', 'description' => 'Oil, air, cabin, and fuel filters for routine vehicle maintenance.'],
            ['name' => 'Suspension', 'slug' => 'suspension', 'image' => 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80', 'description' => 'Shock absorbers, struts, bushings, and ride-control components.'],
            ['name' => 'Electrical', 'slug' => 'electrical', 'image' => 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80', 'description' => 'Lighting, sensors, pumps, ignition, and electrical replacement parts.'],
            ['name' => 'Body Parts', 'slug' => 'body-parts', 'image' => 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80', 'description' => 'Exterior lighting, trims, mirrors, panels, and body replacement parts.'],
        ])->mapWithKeys(fn (array $category) => [
            $category['slug'] => Category::updateOrCreate(['slug' => $category['slug']], $category + ['status' => 'active']),
        ]);

        $brands = collect([
            ['name' => 'Toyota', 'slug' => 'toyota', 'logo' => 'TOYOTA'],
            ['name' => 'Honda', 'slug' => 'honda', 'logo' => 'HONDA'],
            ['name' => 'Nissan', 'slug' => 'nissan', 'logo' => 'NISSAN'],
            ['name' => 'Bosch', 'slug' => 'bosch', 'logo' => 'BOSCH'],
            ['name' => 'Denso', 'slug' => 'denso', 'logo' => 'DENSO'],
            ['name' => 'NGK', 'slug' => 'ngk', 'logo' => 'NGK'],
        ])->mapWithKeys(fn (array $brand) => [
            $brand['slug'] => Brand::updateOrCreate(['slug' => $brand['slug']], $brand + ['status' => 'active']),
        ]);

        $carModels = collect([
            ['make' => 'Toyota', 'model' => 'Vios', 'year_from' => 2013, 'year_to' => 2025],
            ['make' => 'Toyota', 'model' => 'Hilux', 'year_from' => 2015, 'year_to' => 2025],
            ['make' => 'Honda', 'model' => 'Civic', 'year_from' => 2016, 'year_to' => 2025],
            ['make' => 'Honda', 'model' => 'City', 'year_from' => 2014, 'year_to' => 2025],
            ['make' => 'Nissan', 'model' => 'Almera', 'year_from' => 2012, 'year_to' => 2024],
            ['make' => 'Perodua', 'model' => 'Myvi', 'year_from' => 2011, 'year_to' => 2025],
            ['make' => 'Proton', 'model' => 'X70', 'year_from' => 2018, 'year_to' => 2025],
            ['make' => 'Mazda', 'model' => 'CX-5', 'year_from' => 2017, 'year_to' => 2025],
        ])->mapWithKeys(fn (array $model) => [
            "{$model['make']} {$model['model']}" => CarModel::updateOrCreate($model, $model),
        ]);

        $products = [
            [
                'name' => 'Brake Pads',
                'sku' => 'WA-BRK-1001',
                'category' => 'brake-system',
                'brand' => 'bosch',
                'description' => 'Low-dust ceramic brake pad set for confident daily stopping performance and quiet operation.',
                'specifications' => ['Material' => 'Ceramic compound', 'Position' => 'Front axle', 'Package' => 'Complete axle set', 'Warranty' => '12 months'],
                'price_rm' => 285,
                'price_usd' => 61,
                'stock_status' => 'in-stock',
                'quantity' => 42,
                'featured' => true,
                'bestseller' => true,
                'models' => ['Honda Civic', 'Honda City', 'Toyota Vios'],
                'images' => ['https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Oil Filter',
                'sku' => 'WA-FLT-2104',
                'category' => 'filters',
                'brand' => 'toyota',
                'description' => 'OEM-equivalent spin-on oil filter for steady oil flow and reliable filtration between service intervals.',
                'specifications' => ['Type' => 'Spin-on oil filter', 'Fitment' => 'OEM equivalent', 'Origin' => 'Malaysia stock', 'Interval' => 'Routine service'],
                'price_rm' => 48,
                'price_usd' => 10,
                'stock_status' => 'in-stock',
                'quantity' => 180,
                'featured' => true,
                'bestseller' => false,
                'models' => ['Toyota Hilux', 'Toyota Vios', 'Perodua Myvi'],
                'images' => ['https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1e?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Air Filter',
                'sku' => 'WA-FLT-2206',
                'category' => 'filters',
                'brand' => 'denso',
                'description' => 'High-flow engine air filter designed to protect the intake system from dust and road debris.',
                'specifications' => ['Type' => 'Panel air filter', 'Media' => 'Multi-layer filtration', 'Fitment' => 'Direct replacement', 'Package' => 'Single piece'],
                'price_rm' => 68,
                'price_usd' => 15,
                'stock_status' => 'in-stock',
                'quantity' => 95,
                'featured' => false,
                'bestseller' => true,
                'models' => ['Perodua Myvi', 'Toyota Vios', 'Honda City'],
                'images' => ['https://images.unsplash.com/photo-1606577924006-27d39b132ae2?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Spark Plug',
                'sku' => 'WA-IGN-3308',
                'category' => 'engine-parts',
                'brand' => 'ngk',
                'description' => 'Long-life iridium spark plug pack for sharper ignition, smoother idle, and better fuel economy.',
                'specifications' => ['Electrode' => 'Iridium tip', 'Quantity' => '4 pieces', 'Gap' => 'Factory preset', 'Service life' => 'Up to 100,000 km'],
                'price_rm' => 178,
                'price_usd' => 38,
                'stock_status' => 'low-stock',
                'quantity' => 9,
                'featured' => true,
                'bestseller' => true,
                'models' => ['Honda City', 'Honda Civic', 'Nissan Almera'],
                'images' => ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Engine Mount',
                'sku' => 'WA-ENG-4102',
                'category' => 'engine-parts',
                'brand' => 'honda',
                'description' => 'Durable engine mounting replacement that reduces vibration and restores stable engine positioning.',
                'specifications' => ['Material' => 'Rubber and steel', 'Position' => 'Vehicle specific', 'Fitment' => 'OEM-style', 'Warranty' => '12 months'],
                'price_rm' => 235,
                'price_usd' => 50,
                'stock_status' => 'in-stock',
                'quantity' => 24,
                'featured' => false,
                'bestseller' => false,
                'models' => ['Honda Civic', 'Honda City'],
                'images' => ['https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Fuel Pump',
                'sku' => 'WA-ELC-5208',
                'category' => 'electrical',
                'brand' => 'denso',
                'description' => 'Reliable electric fuel pump module for consistent fuel delivery and stable engine performance.',
                'specifications' => ['Type' => 'Electric fuel pump', 'Connector' => 'OEM specification', 'Testing' => 'Bench tested', 'Warranty' => '12 months'],
                'price_rm' => 420,
                'price_usd' => 90,
                'stock_status' => 'preorder',
                'quantity' => 0,
                'featured' => false,
                'bestseller' => false,
                'models' => ['Toyota Hilux', 'Nissan Almera', 'Toyota Vios'],
                'images' => ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Headlight',
                'sku' => 'WA-BDY-7702',
                'category' => 'body-parts',
                'brand' => 'nissan',
                'description' => 'Replacement headlight assembly with clear lens, sharp beam pattern, and factory-style fitment.',
                'specifications' => ['Side' => 'Right hand', 'Lens' => 'UV-coated polycarbonate', 'Bulb type' => 'LED compatible', 'Fitment' => 'Plug-and-play'],
                'price_rm' => 620,
                'price_usd' => 133,
                'stock_status' => 'in-stock',
                'quantity' => 16,
                'featured' => false,
                'bestseller' => false,
                'models' => ['Toyota Vios', 'Honda City', 'Nissan Almera'],
                'images' => ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80'],
            ],
            [
                'name' => 'Shock Absorber',
                'sku' => 'WA-SUS-4402',
                'category' => 'suspension',
                'brand' => 'toyota',
                'description' => 'Gas-charged shock absorber tuned for daily comfort, road stability, and load handling.',
                'specifications' => ['Type' => 'Gas charged', 'Position' => 'Rear axle', 'Finish' => 'Corrosion resistant', 'Warranty' => '12 months'],
                'price_rm' => 365,
                'price_usd' => 78,
                'stock_status' => 'in-stock',
                'quantity' => 31,
                'featured' => true,
                'bestseller' => true,
                'models' => ['Toyota Hilux', 'Mazda CX-5', 'Proton X70'],
                'images' => ['https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80'],
            ],
        ];

        foreach ($products as $productData) {
            $product = Product::updateOrCreate(
                ['sku' => $productData['sku']],
                [
                    'name' => $productData['name'],
                    'slug' => Str::slug($productData['name']),
                    'category_id' => $categories[$productData['category']]->id,
                    'brand_id' => $brands[$productData['brand']]->id,
                    'description' => $productData['description'],
                    'specifications' => $productData['specifications'],
                    'price_rm' => $productData['price_rm'],
                    'price_usd' => $productData['price_usd'],
                    'stock_status' => $productData['stock_status'],
                    'quantity' => $productData['quantity'],
                    'featured' => $productData['featured'],
                    'bestseller' => $productData['bestseller'],
                    'status' => 'active',
                ],
            );

            $product->carModels()->sync(collect($productData['models'])->map(fn (string $model) => $carModels[$model]->id)->all());
            $product->images()->delete();

            foreach ($productData['images'] as $index => $image) {
                $product->images()->create([
                    'image_path' => $image,
                    'alt_text' => $product->name,
                    'sort_order' => $index,
                ]);
            }
        }

        foreach ([
            'site_name' => 'WA Spare Parts',
            'slogan' => 'Your Trusted Auto Parts Partner',
            'business' => 'Automotive spare parts retail, wholesale, and sourcing support',
            'country' => 'Malaysia',
            'city' => 'Kuala Lumpur',
            'location' => 'Kuala Lumpur, Malaysia',
            'shipping_coverage' => 'All Malaysia',
            'address' => 'Kuala Lumpur, Malaysia',
            'phone' => '0601111314923',
            'email' => 'nasrullah0201@icloud.com',
            'whatsapp_number' => '0601111314923',
            'business_hours' => 'Monday to Saturday, 9:00 AM - 6:00 PM',
            'tiktok_url' => 'https://www.tiktok.com/@waautoparts?_r=1&_t=ZS-96CjC7Df07w',
            'google_maps_url' => 'https://maps.app.goo.gl/Syj3wLb2EH6gGN9A8',
            'delivery_information' => 'Shipping is available across Malaysia. Final delivery cost and timing are confirmed before payment.',
            'payment_methods' => json_encode(['Bank transfer', 'Cash', 'Card']),
        ] as $key => $value) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
