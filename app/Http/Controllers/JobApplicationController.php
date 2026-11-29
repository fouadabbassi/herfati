<?php

namespace App\Http\Controllers;

use App\Models\JobApplication;
use App\Models\FreeJob;
use App\Http\Requests\StoreJobApplicationRequest;
use Illuminate\Http\Request;

class JobApplicationController extends Controller
{
    /**
     * قائمة طلبات التقديم الخاصة بالمستخدم المسجل
     */
    public function index()
    {
        $applications = JobApplication::with('job')
            ->where('user_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json($applications);
    }

    /**
     * عرض طلب تقديم معين (لصاحب الطلب فقط)
     */
    public function show(JobApplication $application)
    {
        // المستخدم يرى طلبه فقط
        if ($application->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بالاطلاع على هذا الطلب'], 403);
        }

        return response()->json($application->load('job'));
        //return view('job_applications.show', compact('application'));
    }

    /**
     * إنشاء طلب تقديم جديد
     */
    public function store(StoreJobApplicationRequest $request)
    {
        $validated = $request->validated();

        // منع التكرار - المستخدم لا يقدم على نفس الوظيفة مرتين
        $exists = JobApplication::where('job_id', $validated['job_id'])
            ->where('user_id', auth()->id())
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'لقد قدمت بالفعل على هذه الوظيفة'], 409);
        }

        $validated['user_id'] = auth()->id();

        $application = JobApplication::create($validated);

        return response()->json($application->load('job'), 201);
        //return redirect()->route('job_applications.index')->with('success', 'تم تقديم الطلب بنجاح.');
    }

    /**
     * تحديث حالة الطلب (من قبل المسجل/صاحب الوظيفة)
     */
    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,accepted,rejected',
            'notes' => 'nullable|string',
        ]);

        $application = JobApplication::findOrFail($id);

        // صاحب الوظيفة فقط يمكنه تحديث الحالة
        $jobOwner = FreeJob::where('id', $application->job_id)
            ->where('user_id', auth()->id())
            ->exists();

        if (!$jobOwner) {
            return response()->json(['message' => 'غير مصرح لك بتحديث حالة هذا الطلب'], 403);
        }

        $application->status = $validated['status'];
        if (array_key_exists('notes', $validated)) {
            $application->notes = $validated['notes'];
        }
        $application->save();

        return response()->json($application->load('job'));
    }

    /**
     * عرض كل طلبات وظيفة معينة (لصاحب الوظيفة فقط)
     */
    public function indexForJob($jobId)
    {
        $job = FreeJob::findOrFail($jobId);

        // صاحب الوظيفة فقط يرى الطلبات
        if ($job->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بعرض طلبات هذه الوظيفة'], 403);
        }

        $applications = JobApplication::with('user')
            ->where('job_id', $jobId)
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json($applications);
    }

    /**
     * حذف/سحب طلب التقديم الخاص بالمستخدم
     */
    public function destroy(JobApplication $application)
    {
        // المستخدم يسحب طلبه فقط
        if ($application->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بحذف هذا الطلب'], 403);
        }

        $application->delete();
        return response()->json(null, 204);
        //return redirect()->route('job_applications.index')->with('success', 'تم سحب الطلب بنجاح.');
    }

    /**
     * Display a listing of the resource.
     */
    /*public function index()
    {
        $jobApplications = JobApplication::all();
        return response()->json($jobApplications);
        //return view('job_applications.index', compact('jobApplications'));
    }*/
}
