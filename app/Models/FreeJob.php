<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FreeJob extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'description','user_id',
        'job_image', 'location', 'salary',
        'employment_type', 'experience_required',
        'education_required', 'skills_required',
        'language_requirements', 'is_featured', 'expires_at', 'category_id'
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'expires_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * فئة الوظيفة
     */
    public function category()
    {
        return $this->belongsTo(JobCategory::class);
    }
}
