<?php

namespace App\Http\Controllers;

use App\Models\SavedJob;
use Illuminate\Http\Request;
use App\Http\Requests\StoreSavedJobRequest;

class SavedJobController extends Controller
{
    /**
     * Display saved jobs for the authenticated user.
     */
    public function index()
    {
        $savedJobs = SavedJob::where('user_id', auth()->id())
            ->with('job')
            ->get();

        return response()->json($savedJobs);
    }

    /**
     * Save (bookmark) a job for the authenticated user.
     */
    public function store(StoreSavedJobRequest $request)
    {
        $validated = $request->validated();
        $userId = auth()->id();

        // Check for duplicate — friendly message instead of 500
        $exists = SavedJob::where('user_id', $userId)
            ->where('job_id', $validated['job_id'])
            ->first();

        if ($exists) {
            return response()->json(['message' => 'Job already saved'], 409);
        }

        $savedJob = SavedJob::create([
            'user_id' => $userId,
            'job_id'  => $validated['job_id'],
        ]);

        return response()->json($savedJob, 201);
    }

    /**
     * Remove a saved job (only if it belongs to the auth user).
     */
    public function destroy(SavedJob $savedJob)
    {
        if ($savedJob->user_id != auth()->id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $savedJob->delete();

        return response()->json(null, 204);
    }

    /**
     * Check if a specific job is saved by the authenticated user.
     */
    public function isSaved($jobId)
    {
        $saved = SavedJob::where('user_id', auth()->id())
            ->where('job_id', $jobId)
            ->exists();

        return response()->json(['saved' => $saved]);
    }
}
