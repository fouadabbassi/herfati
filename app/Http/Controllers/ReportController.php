<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Http\Requests\StoreReportRequest;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    /**
     * عرض جميع البلاغات (للمشرف فقط)
     */
    public function index(Request $request)
    {
        $query = Report::with(['reporter', 'reportable']);

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $reports = $query->orderBy('created_at', 'desc')->paginate(15);

        return response()->json($reports);
    }

    /**
     * تخزين بلاغ جديد
     */
    public function store(StoreReportRequest $request)
    {
        $validated = $request->validated();

        // المستخدم الحالي هو المُبلّغ
        $validated['reporter_id'] = auth()->id();

        // منع البلاغ المكرر من نفس المستخدم على نفس العنصر
        $exists = Report::where('reporter_id', auth()->id())
            ->where('reportable_type', $validated['reportable_type'])
            ->where('reportable_id', $validated['reportable_id'])
            ->where('status', 'pending')
            ->first();

        if ($exists) {
            return response()->json(['message' => 'لقد أبلغت عن هذا العنصر مسبقاً'], 409);
        }

        $report = Report::create($validated);

        return response()->json($report->load(['reporter', 'reportable']), 201);
    }

    /**
     * عرض بلاغ واحد
     */
    public function show(Report $report)
    {
        return response()->json($report->load(['reporter', 'reportable']));
    }

    /**
     * تحديث بلاغ
     */
    public function update(StoreReportRequest $request, Report $report)
    {
        $validated = $request->validated();
        $report->update($validated);

        return response()->json($report->load(['reporter', 'reportable']));
    }

    /**
     * حل بلاغ (تغيير الحالة إلى resolved)
     */
    public function resolve(Report $report)
    {
        $report->status = 'resolved';
        $report->save();

        return response()->json(['message' => 'تم حل البلاغ بنجاح', 'report' => $report]);
    }

    /**
     * حذف بلاغ
     */
    public function destroy(Report $report)
    {
        $report->delete();

        return response()->json(null, 204);
    }
}
