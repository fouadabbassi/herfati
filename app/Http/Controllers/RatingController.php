<?php

namespace App\Http\Controllers;

use App\Models\Rating;
use Illuminate\Http\Request;
use App\Http\Requests\StoreRatingRequest;

class RatingController extends Controller
{
    public function averageRating(Request $request)
    {
        $rateableId = $request->input('rateable_id');
        $rateableType = $request->input('rateable_type');

        $avg = Rating::where('rateable_id', $rateableId)
                     ->where('rateable_type', $rateableType)
                     ->avg('rating');

        $count = Rating::where('rateable_id', $rateableId)
                       ->where('rateable_type', $rateableType)
                       ->count();

        return response()->json([
            'average' => $avg !== null ? round($avg, 2) : 0,
            'count' => $count,
        ]);
    }
    /**
     * Display a listing of the resource.
     */
    /*public function index()
    {
        $ratings = Rating::all();
        return response()->json($ratings);
        //return view('ratings.index', compact('ratings'));
    }

    /**
     * Show the form for creating a new resource.
     */
    /*public function create()
    {
        //return view('ratings.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRatingRequest $request)
    {
        $validated = $request->validated();

        // المستخدم الحالي هو من قيّم
        $validated['rated_by'] = auth()->id();

        // منع التقييم الذاتي
        $rateableType = $validated['rateable_type'];
        if ($rateableType === 'App\Models\User' && (int)$validated['rateable_id'] === auth()->id()) {
            return response()->json(['message' => 'لا يمكنك تقييم نفسك'], 403);
        }

        $rating = Rating::create($validated);
        return response()->json($rating, 201);
        //return redirect()->route('ratings.index')->with('success', 'Rating created successfully.');
    }

    /**
     * عرض التقييمات (مع فلترة اختيارية).
     */
    public function index(Request $request)
    {
        $query = Rating::query();

        if ($request->has('rateable_type') && $request->rateable_type) {
            $query->where('rateable_type', $request->rateable_type);
        }
        if ($request->has('rateable_id') && $request->rateable_id) {
            $query->where('rateable_id', $request->rateable_id);
        }

        $ratings = $query->with('rater')->orderBy('created_at', 'desc')->paginate(10);

        return response()->json($ratings);
    }

    /**
     * تقييمات مستخدم معين.
     */
    public function userRatings($userId)
    {
        $ratings = Rating::where('rateable_type', 'App\Models\User')
            ->where('rateable_id', $userId)
            ->with('rater')
            ->orderBy('created_at', 'desc')
            ->get();

        $average = Rating::where('rateable_type', 'App\Models\User')
            ->where('rateable_id', $userId)
            ->avg('rating');

        return response()->json([
            'average' => $average !== null ? round($average, 2) : 0,
            'count' => $ratings->count(),
            'ratings' => $ratings,
        ]);
    }

    /**
     * تقييمات شركة معينة.
     */
    public function companyRatings($companyId)
    {
        $ratings = Rating::where('rateable_type', 'App\Models\Company')
            ->where('rateable_id', $companyId)
            ->with('rater')
            ->orderBy('created_at', 'desc')
            ->get();

        $average = Rating::where('rateable_type', 'App\Models\Company')
            ->where('rateable_id', $companyId)
            ->avg('rating');

        return response()->json([
            'average' => $average !== null ? round($average, 2) : 0,
            'count' => $ratings->count(),
            'ratings' => $ratings,
        ]);
    }

    /**
     * تقييمات مجموعة معينة.
     */
    public function groupRatings($groupId)
    {
        $ratings = Rating::where('rateable_type', 'App\Models\Group')
            ->where('rateable_id', $groupId)
            ->with('rater')
            ->orderBy('created_at', 'desc')
            ->get();

        $average = Rating::where('rateable_type', 'App\Models\Group')
            ->where('rateable_id', $groupId)
            ->avg('rating');

        return response()->json([
            'average' => $average !== null ? round($average, 2) : 0,
            'count' => $ratings->count(),
            'ratings' => $ratings,
        ]);
    }

    /**
     * Display the specified resource.
     */
    /*public function show(Rating $rating)
    {
        return response()->json($rating);
        //return view('ratings.show', compact('rating'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    /*public function edit(Rating $rating)
    {
        //return view('ratings.edit', compact('rating'));
    }

    /**
     * Update the specified resource in storage.
     */
    /*public function update(StoreRatingRequest $request, Rating $rating)
    {
        $validated = $request->validated();
        $rating->update($validated);
        return response()->json($rating);
        //return redirect()->route('ratings.index')->with('success', 'Rating updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    /*()public function destroy(Rating $rating)
    {
        $rating->delete();
        return response()->json(null, 204);
        //return redirect()->route('ratings.index')->with('success', 'Rating deleted successfully.');
    }*/
}
