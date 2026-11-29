import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ratingService } from "../api/services/ratingService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Get Average Rating
// تقبل: { rateableType: "App\Models\Company", rateableId: 1 }
export const getAverageRating = createAsyncThunk(
    "rating/getAverage",
    async ({ rateableType, rateableId }, { rejectWithValue }) => {
        try {
            return await ratingService.getAverageRating(rateableType, rateableId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 2. Submit Rating
// تقبل: { rateable_type, rateable_id, rating, comment }
export const submitRating = createAsyncThunk(
    "rating/submit",
    async (ratingData, { rejectWithValue }) => {
        try {
            return await ratingService.submitRating(ratingData);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    // بيانات العرض
    averageRating: 0,       // المتوسط (مثلاً 4.5)
    totalRatings: 0,        // عدد الأشخاص الذين قيموا (مثلاً 120 reviews)
    userRating: null,       // تقييم المستخدم الحالي (إذا كان قد قيم سابقاً)
    
    // حالات التحميل
    loading: false,         // تحميل عام
    submitLoading: false,   // تحميل خاص بزر الإرسال
    
    // الرسائل
    error: null,
    successMessage: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const ratingSlice = createSlice({
    name: "rating",
    initialState,
    reducers: {
        // تنظيف الرسائل بعد الظهور
        clearRatingMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        // إعادة تعيين البيانات عند مغادرة الصفحة
        resetRatingState: (state) => {
            state.averageRating = 0;
            state.totalRatings = 0;
            state.userRating = null;
            state.error = null;
            state.successMessage = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Get Average Rating ---
            .addCase(getAverageRating.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAverageRating.fulfilled, (state, action) => {
                state.loading = false;
                // نفترض أن الباكند يعيد JSON بالشكل: { average: 4.5, count: 20 }
                state.averageRating = action.payload.average || 0;
                state.totalRatings = action.payload.count || 0;
            })
            .addCase(getAverageRating.rejected, (state, action) => {
                state.loading = false;
                // لا نعرض خطأ هنا عادةً، قد يكون الكيان جديداً ولا يملك تقييمات
                state.averageRating = 0;
                state.totalRatings = 0;
            })

            // --- Submit Rating ---
            .addCase(submitRating.pending, (state) => {
                state.submitLoading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(submitRating.fulfilled, (state, action) => {
                state.submitLoading = false;
                state.successMessage = "Thank you! Your rating has been submitted.";
                
                // تحديث البيانات محلياً لتعكس التقييم الجديد فوراً
                state.userRating = action.payload.data || action.payload;
                
                // (اختياري) يمكنك إعادة حساب المتوسط تقريبياً هنا أو إعادة طلب getAverageRating
            })
            .addCase(submitRating.rejected, (state, action) => {
                state.submitLoading = false;
                state.error = action.payload?.message || "Failed to submit rating. Please try again.";
            });
    },
});

export const { clearRatingMessages, resetRatingState } = ratingSlice.actions;
export default ratingSlice.reducer;