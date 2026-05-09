<?php

namespace Database\Factories;

use App\Models\Brand;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->words(3, true);

        return [
            'name' => Str::title($name),
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1000, 9999),
            'sku' => 'WA-'.fake()->unique()->bothify('???-####'),
            'category_id' => Category::factory(),
            'brand_id' => Brand::factory(),
            'description' => fake()->paragraph(),
            'specifications' => ['Warranty' => '12 months'],
            'price_rm' => fake()->numberBetween(40, 900),
            'price_usd' => fake()->numberBetween(10, 200),
            'stock_status' => fake()->randomElement(['in-stock', 'low-stock', 'out-of-stock', 'preorder']),
            'quantity' => fake()->numberBetween(0, 200),
            'featured' => fake()->boolean(25),
            'bestseller' => fake()->boolean(25),
            'status' => 'active',
        ];
    }
}
