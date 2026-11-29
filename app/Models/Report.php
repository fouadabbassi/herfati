<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    use HasFactory;

    protected $fillable = [
        'reporter_id', 'reportable_type', 'reportable_id', 'reason', 'status',
    ];

    /**
     * العنصر المُبلّغ عنه ( polymorphic )
     */
    public function reportable()
    {
        return $this->morphTo();
    }

    /**
     * المستخدم الذي قدم البلاغ
     */
    public function reporter()
    {
        return $this->belongsTo(User::class, 'reporter_id');
    }
}
