<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreFreeJobRequest;
use App\Models\FreeJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FreeJobController extends Controller
{
    /**
     * عرض جميع الوظائف مع الفلترة والبحث والتمييز
     */
    public function index(Request $request)
    {
        $query = FreeJob::with(['user', 'category']);

        // البحث النصي
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%")
                  ->orWhere('skills_required', 'like', "%{$search}%");
            });
        }
        if ($request->has('location') && $request->location) {
            $query->where('location', 'like', "%{$request->location}%");
        }
        if ($request->has('employment_type') && $request->employment_type) {
            $query->where('employment_type', $request->employment_type);
        }
        if ($request->has('min_salary') && $request->min_salary) {
            $query->where('salary', '>=', $request->min_salary);
        }

        // فلترة حسب التمييز (المميزة أولاً)
        if ($request->has('featured') && $request->featured) {
            $query->where('is_featured', true);
        }

        // فلترة حسب الفئة
        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // الترتيب حسب الأحدث أو الأعلى راتباً
        if ($request->has('sort') && $request->sort === 'salary') {
            $query->orderBy('salary', 'desc');
        } else {
            $query->latest();
        }

        $jobs = $query->paginate(15);

        return response()->json($jobs);
    }

    /**
     * Display a listing of the resource.
     */
   /* public function index()
    {
        $freeJobs = FreeJob::all();
        return response()->json($freeJobs);
        //return view('freejobs.index', compact('freeJobs'));
    }*/

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //return view('freejobs.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreFreeJobRequest $request)
    {
        $validated = $request->validated();

        // المستخدم الحالي هو صاحب الوظيفة
        $validated['user_id'] = auth()->id();

        if ($request->hasFile('job_image')) {
            $validated['job_image'] = $request->file('job_image')->store('job_images', 'public');
        }

        $freeJob = FreeJob::create($validated);

        return response()->json($freeJob->load(['user', 'category']), 201);
        //return redirect()->route('freejobs.index')->with('success', 'FreeJob created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(FreeJob $freeJob)
    {
        return response()->json($freeJob->load(['user', 'category']));
        //return view('freejobs.show', compact('freeJob'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FreeJob $freeJob)
    {
        //return view('freejobs.edit', compact('freeJob'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreFreeJobRequest $request, FreeJob $freeJob)
    {
        // صاحب الوظيفة فقط يمكنه تعديلها
        if ($freeJob->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بتعديل هذه الوظيفة'], 403);
        }

        $validated = $request->validated();

        if ($request->hasFile('job_image')) {
            if ($freeJob->job_image) {
                Storage::disk('public')->delete($freeJob->job_image);
            }
            $validated['job_image'] = $request->file('job_image')->store('job_images', 'public');
        }

        $freeJob->update($validated);

        return response()->json($freeJob->load(['user', 'category']));
        //return redirect()->route('freejobs.index')->with('success', 'FreeJob updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FreeJob $freeJob)
    {
        // صاحب الوظيفة فقط يمكنه حذفها
        if ($freeJob->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بحذف هذه الوظيفة'], 403);
        }

        if ($freeJob->job_image) {
            Storage::disk('public')->delete($freeJob->job_image);
        }

        $freeJob->delete();

        return response()->json(null, 204);
        //return redirect()->route('freejobs.index')->with('success', 'FreeJob deleted successfully.');
    }

    // ======== التمييز والميزات ========

    /**
     * تبديل حالة التمييز للوظيفة (صاحبها أو المشرف فقط)
     * يتم تعيين تاريخ انتهاء الصلاحية إلى 30 يوماً من الآن
     */
    public function feature(FreeJob $freeJob)
    {
        $userId = auth()->id();
        $user = auth()->user();

        // صاحب الوظيفة أو المشرف فقط يمكنه تمييزها
        if ($freeJob->user_id !== $userId && $user->role !== 'admin') {
            return response()->json(['message' => 'غير مصرح لك بتمييز هذه الوظيفة'], 403);
        }

        $freeJob->is_featured = !$freeJob->is_featured;

        if ($freeJob->is_featured) {
            // عند التمييز: تعيين تاريخ انتهاء بعد 30 يوم
            $freeJob->expires_at = now()->addDays(30);
        } else {
            // عند إلغاء التمييز: مسح تاريخ الانتهاء
            $freeJob->expires_at = null;
        }

        $freeJob->save();

        return response()->json([
            'message' => $freeJob->is_featured ? 'تم تمييز الوظيفة بنجاح' : 'تم إلغاء تمييز الوظيفة',
            'job' => $freeJob,
        ]);
    }

    /**
     * عرض وظائف مشابهة (نفس الفئة) باستثناء الوظيفة الحالية
     */
    public function related(FreeJob $freeJob)
    {
        $relatedJobs = FreeJob::with(['user', 'category'])
            ->where('category_id', $freeJob->category_id)
            ->where('id', '!=', $freeJob->id)
            ->latest()
            ->paginate(8);

        return response()->json($relatedJobs);
    }
}
