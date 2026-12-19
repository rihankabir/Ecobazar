<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();

            $table->foreignId('category_id')
                ->constrained('categories')
                ->restrictOnDelete();

            $table->foreignId('brand_id')
                ->nullable()
                ->constrained('brands')
                ->nullOnDelete();

            $table->string('name');
            $table->string('slug')->unique();
            $table->string('sku', 100)->unique();

            $table->text('short_description')->nullable();
            $table->longText('description');
            $table->text('additional_information')->nullable();

            $table->decimal('price', 12, 2);
            $table->decimal('discount_price', 12, 2)->nullable();

            $table->unsignedInteger('stock')->default(0);

            $table->decimal('average_rating', 3, 2)->default(0);
            $table->unsignedInteger('total_reviews')->default(0);

            $table->boolean('has_variants')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_hot')->default(false);

            $table->timestamp('deal_expire_at')->nullable();

            $table->boolean('status')->default(true);

            $table->timestamps();

            $table->index(['status', 'category_id']);
            $table->index(['status', 'brand_id']);
            $table->index(['status', 'price']);
            $table->index(['status', 'is_featured']);
            $table->index(['status', 'is_popular']);
            $table->index(['status', 'is_hot']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};