<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * إضافة حقول التمييز والفئات للوظائف
     */
    public function up(): void
    {
        Schema::table('free_jobs', function (Blueprint $table) {
            $table->boolean('is_featured')->default(false)->after('user_id');
            $table->timestamp('expires_at')->nullable()->after('is_featured');
            $table->unsignedBigInteger('category_id')->nullable()->after('expires_at');
            $table->foreign('category_id')->references('id')->on('job_categories')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('free_jobs', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->dropColumn(['is_featured', 'expires_at', 'category_id']);
        });
    }
};
