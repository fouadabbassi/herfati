<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Models\Company;
use App\Models\FreeJob;
use App\Models\Group;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    /**
     * عرض قائمة المستخدمين (مع دعم التصفح).
     */
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('nationality', 'like', "%{$search}%")
                  ->orWhere('skills', 'like', "%{$search}%");
            });
        }

        $users = $query->latest()->paginate(15);

        return response()->json($users);
    }

    /**
     * إنشاء مستخدم جديد.
     */
    public function store(StoreUserRequest $request)
    {
        try {
            DB::beginTransaction();

            $validated = $request->validated();
            
            $validated['password'] = Hash::make($request->password);

            if ($request->hasFile('profile_image')) {
                $validated['profile_image'] = $this->uploadFile($request->file('profile_image'), 'profile_images');
            }

            if ($request->hasFile('cv_file')) {
                $validated['cv_file'] = $this->uploadFile($request->file('cv_file'), 'cv_files');
            }

            $user = User::create($validated);

            DB::commit();

            return response()->json([
                'message' => 'User created successfully',
                'user' => $user
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Error creating user', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * عرض بيانات مستخدم محدد.
     */
    public function show(User $user)
    {
        return response()->json($user);
    }

    /**
     * تحديث بيانات المستخدم.
     */
    public function update(Request $request, User $user)
    {
        try {
            // التحقق من البيانات
            $validated = $request->validate([
                'name' => 'sometimes|string|max:255',
                'email' => 'sometimes|email|unique:users,email,' . $user->id,
                'password' => 'nullable|string|min:8',
                'profile_image' => 'nullable|image|max:2048',
                'cv_file' => 'nullable|file|mimes:pdf,doc,docx|max:5120',
            ]);

            // التعامل مع كلمة المرور
            if ($request->filled('password')) {
                $validated['password'] = Hash::make($request->password);
            } else {
                unset($validated['password']);
            }

            // التعامل مع الصور والملفات
            if ($request->hasFile('profile_image')) {
                $this->deleteFile($user->profile_image);
                $validated['profile_image'] = $this->uploadFile($request->file('profile_image'), 'profile_images');
            }

            if ($request->hasFile('cv_file')) {
                $this->deleteFile($user->cv_file);
                $validated['cv_file'] = $this->uploadFile($request->file('cv_file'), 'cv_files');
            }

            $user->update($validated);

            return response()->json([
                'message' => 'User updated successfully',
                'user' => $user
            ]);

        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating user', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * حذف المستخدم وملفاته.
     */
    public function destroy(User $user)
    {
        try {
            DB::beginTransaction();

            $this->deleteFile($user->profile_image);
            $this->deleteFile($user->cv_file);

            $user->delete();

            DB::commit();

            return response()->json(['message' => 'User deleted successfully'], 200);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Error deleting user', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * جلب محتوى المستخدم.
     */
    public function userCreatedContent(User $user)
    {
        $jobs = FreeJob::where('user_id', $user->id)->latest()->get();
        $companies = Company::where('user_id', $user->id)->latest()->get();
        $groups = Group::where('creator_id', $user->id)->latest()->get();

        return response()->json([
            'user_id' => $user->id,
            'jobs' => $jobs,
            'companies' => $companies,
            'groups' => $groups,
        ]);
    }

    // --- دوال مساعدة ---

    private function uploadFile($file, $path)
    {
        return $file->store($path, 'public');
    }

    private function deleteFile($path)
    {
        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    /**
     * تحديث الملف الشخصي للمستخدم الحالي.
     */
    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        try {
            $validated = $request->validate([
                'name' => 'sometimes|string|max:255',
                'phone_number' => 'nullable|string|max:20',
                'address' => 'nullable|string',
                'date_of_birth' => 'nullable|date',
                'gender' => 'nullable|string',
                'nationality' => 'nullable|string',
                'work_experience' => 'nullable|string',
                'education' => 'nullable|string',
                'skills' => 'nullable|string',
                'languages' => 'nullable|string',
                'certifications' => 'nullable|string',
                'social_links' => 'nullable|string',
                'profile_image' => 'nullable|image|max:2048',
                'cv_file' => 'nullable|file|mimes:pdf,doc,docx|max:5120',
            ]);

            if ($request->hasFile('profile_image')) {
                $this->deleteFile($user->profile_image);
                $validated['profile_image'] = $this->uploadFile($request->file('profile_image'), 'profile_images');
            }

            if ($request->hasFile('cv_file')) {
                $this->deleteFile($user->cv_file);
                $validated['cv_file'] = $this->uploadFile($request->file('cv_file'), 'cv_files');
            }

            $user->update($validated);

            return response()->json([
                'message' => 'Profile updated successfully',
                'user' => $user,
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating profile'], 500);
        }
    }

    /**
     * تغيير كلمة المرور للمستخدم الحالي.
     */
    public function changePassword(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        if (!Hash::check($validated['current_password'], $user->password)) {
            return response()->json(['message' => 'كلمة المرور الحالية غير صحيحة'], 403);
        }

        $user->update(['password' => Hash::make($validated['new_password'])]);

        return response()->json(['message' => 'Password changed successfully']);
    }

    /**
     * إحصائيات لوحة القيادة.
     */
    public function dashboardStats()
    {
        $user = auth()->user();

        $stats = [
            'jobs_count' => FreeJob::where('user_id', $user->id)->count(),
            'companies_count' => Company::where('user_id', $user->id)->count(),
            'groups_count' => Group::where('creator_id', $user->id)->count(),
            'applications_count' => $user->jobApplications ? $user->jobApplications()->count() : 0,
        ];

        // إذا كان المستخدم صاحب وظائف، جلب عدد طلبات التقديم على وظائفه
        $myJobIds = FreeJob::where('user_id', $user->id)->pluck('id');
        $stats['received_applications'] = \App\Models\JobApplication::whereIn('job_id', $myJobIds)->count();
        $stats['saved_jobs_count'] = \App\Models\SavedJob::where('user_id', $user->id)->count();

        return response()->json($stats);
    }
}