<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreJobCategoryRequest;
use App\Http\Requests\UpdateJobCategoryRequest;
use App\Models\JobCategory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class JobCategoryController extends Controller
{
    /**
     * List job categories with pagination.
     */
    public function index(Request $request): JsonResponse
    {
        $categories = JobCategory::query()
            ->withCount('jobs')
            ->orderBy('name')
            ->paginate($this->perPage($request));

        return response()->json($categories);
    }

    /**
     * Create a job category (admin only via route middleware).
     */
    public function store(StoreJobCategoryRequest $request): JsonResponse
    {
        $category = JobCategory::create($request->validated());

        return response()->json([
            'message' => 'Job category created successfully',
            'data' => $category,
        ], 201);
    }

    /**
     * Show one job category with its jobs.
     */
    public function show(JobCategory $jobCategory): JsonResponse
    {
        $jobCategory->load('jobs')->loadCount('jobs');

        return response()->json($jobCategory);
    }

    /**
     * Update a job category (admin only via route middleware).
     */
    public function update(UpdateJobCategoryRequest $request, JobCategory $jobCategory): JsonResponse
    {
        $jobCategory->update($request->validated());

        return response()->json([
            'message' => 'Job category updated successfully',
            'data' => $jobCategory->loadCount('jobs'),
        ]);
    }

    /**
     * Delete a job category (admin only via route middleware).
     */
    public function destroy(JobCategory $jobCategory): JsonResponse
    {
        $jobCategory->delete();

        return response()->json(null, 204);
    }

    /**
     * Safe per-page value for public pagination.
     */
    private function perPage(Request $request): int
    {
        return max(1, min((int) $request->query('per_page', 15), 100));
    }
}
