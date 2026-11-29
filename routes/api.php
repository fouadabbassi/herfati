<?php
use App\Http\Controllers\AdminController;
use App\Http\Controllers\CompanyController;
use App\Http\Controllers\FreeJobController;
use App\Http\Controllers\GroupController;
use App\Http\Controllers\GroupMemberController;
use App\Http\Controllers\JobApplicationController;
use App\Http\Controllers\JobCategoryController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\RatingController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SavedJobController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/
// ─── Authentication (Bearer token mode — no cookie sessions) ───────────────
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\VerifyEmailController;

Route::post('/register', [RegisteredUserController::class, 'store'])
    ->name('register');

Route::post('/login', [AuthenticatedSessionController::class, 'store'])
    ->name('login');

Route::post('/forgot-password', [PasswordResetLinkController::class, 'store'])
    ->name('password.email');

Route::post('/reset-password', [NewPasswordController::class, 'store'])
    ->name('password.store');

Route::get('/verify-email/{id}/{hash}', [VerifyEmailController::class, '__invoke'])
    ->middleware(['auth:sanctum', 'signed', 'throttle:6,1'])
    ->name('verification.verify');

Route::post('/email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
    ->middleware(['auth:sanctum', 'throttle:6,1'])
    ->name('verification.send');

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth:sanctum')
    ->name('logout');

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('companies', CompanyController::class);
    Route::apiResource('groups', GroupController::class);
    Route::apiResource('group-members', GroupMemberController::class);

    Route::post('/groups/{id}/invite', [GroupController::class, 'inviteMember']);
    Route::post('/groups/{id}/accept', [GroupController::class, 'acceptInvite']);

    Route::get('/messages', [MessageController::class, 'index']);
    Route::post('/messages', [MessageController::class, 'store']);
    Route::get('/messages/conversations', [MessageController::class, 'index']);
    Route::get('/messages/{userId}', [MessageController::class, 'show']);

    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/unread-count', [NotificationController::class, 'unreadCount']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
    Route::get('/notifications/{id}', [NotificationController::class, 'show']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);

    Route::get('/ratings/average', [RatingController::class, 'averageRating']);
    Route::get('/ratings/user/{userId}', [RatingController::class, 'userRatings']);
    Route::get('/ratings', [RatingController::class, 'index']);
    Route::post('/ratings', [RatingController::class, 'store']);

    // يجب تسجيل هذا المسار قبل apiResource حتى لا يلتقطه مسار {application}
    Route::get('/applications/job/{jobId}', [JobApplicationController::class, 'indexForJob']);
    Route::post('/applications/{id}/status', [JobApplicationController::class, 'updateStatus']);
    Route::apiResource('applications', JobApplicationController::class)->except(['edit', 'create', 'update']);

    // الوظائف المحفوظة (المفضلة)
    Route::get('/saved-jobs', [SavedJobController::class, 'index']);
    Route::get('/saved-jobs/is-saved/{jobId}', [SavedJobController::class, 'isSaved']);
    Route::post('/saved-jobs', [SavedJobController::class, 'store']);
    Route::delete('/saved-jobs/{savedJob}', [SavedJobController::class, 'destroy']);

    // إعدادات الملف الشخصي
    Route::post('/users/update-profile', [UserController::class, 'updateProfile']);
    Route::post('/users/change-password', [UserController::class, 'changePassword']);

    // لوحة القيادة
    Route::get('/dashboard/stats', [UserController::class, 'dashboardStats']);

    // مسارات إضافية للشركات والمجموعات
    Route::get('/companies/{company}/jobs', [CompanyController::class, 'companyJobs']);
    Route::get('/companies/{company}/ratings', [RatingController::class, 'companyRatings']);
    Route::get('/groups/{group}/members', [GroupMemberController::class, 'getGroupMembersByGroupId']);
    Route::get('/groups/{group}/ratings', [RatingController::class, 'groupRatings']);

    // ======== مسارات التمييز للوظائف ========
    Route::post('/free-jobs/{id}/feature', [FreeJobController::class, 'feature']);

    // ======== البلاغات ========
    Route::get('/reports/mine', [ReportController::class, 'mine']);
    Route::post('/reports', [ReportController::class, 'store']);
    Route::get('/reports/{report}', [ReportController::class, 'show']);
});

// ======== مسارات المشرف (admin) ========
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    // إحصائيات لوحة التحكم
    Route::get('/dashboard/stats', [AdminController::class, 'stats']);

    // إدارة المستخدمين
    Route::get('/users', [AdminController::class, 'indexUsers']);
    Route::get('/users/{user}', [AdminController::class, 'showUser']);
    Route::put('/users/{user}', [AdminController::class, 'updateUser']);
    Route::put('/users/{user}/ban', [AdminController::class, 'ban']);
    Route::put('/users/{user}/approve', [AdminController::class, 'approve']);
    Route::put('/users/{user}/role', [AdminController::class, 'updateRole']);

    // إدارة الوظائف (الإشراف)
    Route::get('/jobs', [AdminController::class, 'indexJobs']);
    Route::put('/jobs/{freeJob}/approve', [AdminController::class, 'approveJob']);
    Route::delete('/jobs/{freeJob}', [AdminController::class, 'destroyJob']);

    // إدارة البلاغات
    Route::get('/reports', [ReportController::class, 'index']);
    Route::get('/reports/{report}', [ReportController::class, 'show']);
    Route::put('/reports/{report}/resolve', [ReportController::class, 'resolve']);
    Route::delete('/reports/{report}', [ReportController::class, 'destroy']);

    // إدارة فئات الوظائف
    Route::post('/job-categories', [JobCategoryController::class, 'store']);
    Route::put('/job-categories/{jobCategory}', [JobCategoryController::class, 'update']);
    Route::delete('/job-categories/{jobCategory}', [JobCategoryController::class, 'destroy']);
});

// تصفح عام (قراءة فقط) دون تسجيل دخول
Route::get('users', [UserController::class, 'index']);
Route::get('users/{user}', [UserController::class, 'show']);
Route::get('free-jobs', [FreeJobController::class, 'index']);
Route::get('free-jobs/{freeJob}', [FreeJobController::class, 'show']);
Route::get('free-jobs/related/{freeJob}', [FreeJobController::class, 'related']);
Route::get('job-categories', [JobCategoryController::class, 'index']);
Route::get('job-categories/{jobCategory}', [JobCategoryController::class, 'show']);

// عمليات الحساب الشخصي (الكتابة تتطلب تسجيل الدخول)
Route::middleware('auth:sanctum')->group(function () {
    Route::put('users/{user}', [UserController::class, 'update']);
    Route::delete('users/{user}', [UserController::class, 'destroy']);
    Route::apiResource('free-jobs', FreeJobController::class)->except(['index', 'show']);
    Route::get('users/{user}/content', [UserController::class, 'userCreatedContent']);
});
