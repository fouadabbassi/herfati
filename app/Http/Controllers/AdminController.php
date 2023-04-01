<?php

namespace App\Http\Controllers;

use App\Models\FreeJob;
use App\Models\JobApplication;
use App\Models\JobCategory;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // ======== إحصائيات لوحة التحكم ========

    /**
     * إحصائيات عامة للمشرف
     */
    public function stats()
    {
        $stats = [
            'total_users' => User::count(),
            'total_jobs' => FreeJob::count(),
            'total_companies' => \App\Models\Company::count(),
            'pending_applications' => JobApplication::where('status', 'pending')->count(),
            'users_by_role' => User::selectRaw('role, count(*) as count')->groupBy('role')->pluck('count', 'role'),
            'active_jobs' => FreeJob::where('is_featured', true)->count(),
        ];

        return response()->json($stats);
    }

    // ======== إدارة المستخدمين ========

    /**
     * عرض جميع المستخدمين (قائمة المشرف)
     */
    public function indexUsers(Request $request)
    {
        $query = User::query();

        if ($request->has('role') && $request->role) {
            $query->where('role', $request->role);
        }
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->orderBy('created_at', 'desc')->paginate(15);

        return response()->json($users);
    }

    /**
     * عرض مستخدم واحد
     */
    public function showUser(User $user)
    {
        return response()->json($user);
    }

    /**
     * تعديل بيانات مستخدم
     */
    public function updateUser(Request $request, User $user)
    {
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'role' => 'sometimes|in:user,employer,company,admin',
        ]);

        $user->update($request->only(['name', 'email', 'role']));

        return response()->json($user);
    }

    /**
     * حظر مستخدم (تعطيل الحساب)
     */
    public function ban(User $user)
    {
        $user->is_active = false;
        $user->save();

        return response()->json(['message' => 'تم حظر المستخدم بنجاح', 'user' => $user]);
    }

    /**
     * تنشيط مستخدم (إلغاء الحظر)
     */
    public function approve(User $user)
    {
        $user->is_active = true;
        $user->save();

        return response()->json(['message' => 'تم تنشيط المستخدم بنجاح', 'user' => $user]);
    }

    /**
     * تغيير دور المستخدم
     */
    public function updateRole(Request $request, User $user)
    {
        $request->validate([
            'role' => 'required|in:user,employer,company,admin',
        ]);

        $user->role = $request->role;
        $user->save();

        return response()->json(['message' => 'تم تغيير الدور بنجاح', 'user' => $user]);
    }

    // ======== إدارة الوظائف (الإشراف) ========

    /**
     * قائمة الوظائف للإشراف والمراجعة
     */
    public function indexJobs(Request $request)
    {
        $query = FreeJob::with(['user', 'category']);

        if ($request->has('status') && $request->status === 'featured') {
            $query->where('is_featured', true);
        }
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $jobs = $query->orderBy('created_at', 'desc')->paginate(15);

        return response()->json($jobs);
    }

    /**
     * الموافقة على وظيفة (تمييزها كمعتمدة)
     */
    public function approveJob(FreeJob $freeJob)
    {
        $freeJob->is_featured = true;
        $freeJob->save();

        return response()->json(['message' => 'تمت الموافقة على الوظيفة', 'job' => $freeJob]);
    }

    /**
     * حذف وظيفة من قبل المشرف
     */
    public function destroyJob(FreeJob $freeJob)
    {
        $freeJob->delete();

        return response()->json(null, 204);
    }
}
