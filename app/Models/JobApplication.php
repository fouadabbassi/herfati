<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobApplication extends Model
{
    use HasFactory;

    protected $fillable = [
        'job_id', 'user_id', 'cover_letter', 'status', 'notes'
    ];

    // Relationships
    public function job()
    {
        return $this->belongsTo(FreeJob::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
