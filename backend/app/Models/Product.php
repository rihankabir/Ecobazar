<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
USE Illuminate\Database\Eloquent\Relations\HasOne;

class Product extends Model
{
    protected $fillable = [
'category_id',
'brand_id',
'name',
'slug',
'sku',
'short_description',
'description',
'additional_information',
'price',
'discount_price',
'stock',
'has_variants',
'is_featured',
'is_popular',
'is_hot',
'deal_expire_at',
'status',
    ];
    protected function casts(): array 
    {
        return [
            'price'=>'decimal:2',
            'discount_price'=>'decimal:2',
            'average_rating'=>'decimal:2',
            'total_revious'=>'integer',
            'stock'=>'integer',
            'has_variants'=>'boolean',
'is_featured'=>'boolean',
'is_popular'=>'boolean',
'is_hot'=>'boolean',
'status'=>'boolean',
'date_expire_at'=>'datetime',
        ];
    }
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }
    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)
        ->orderBy('sort_order')
        ->orderBy('id'
        );
    }
    public function primaryImage(): HasOne
    {
        return $this->hasOne(ProductImage::class)
        ->where('is_primary',true)
        ->orderBy('sort_order')
        ->orderBy('id');
    }
}
