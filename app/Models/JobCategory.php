<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobCategory extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug',
    ];

    /**
     * الوظائف التي تنتمي لهذه الفئة
     */
    public function jobs()
    {
        return $this->hasMany(FreeJob::class, 'category_id');
    }
}
