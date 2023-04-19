import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { applicationService } from "../api/services/applicationService";

// =========================================================
// Async Thunks
// =========================================================

// جلب طلباتي
export const getMyApplications = createAsyncThunk(
    "application/getMy",
    async ({ page = 1 } = {}, { rejectWithValue }) => {
        try {
            return await applicationService.getMyApplications(page);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// التقدم لوظيفة
export const applyToJob = createAsyncThunk(
    "application/apply",
    async ({ jobId, coverLetter }, { rejectWithValue }) => {
        try {
            return await applicationService.applyToJob(jobId, coverLetter);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// سحب الطلب
export const withdrawApplication = createAsyncThunk(
    "application/withdraw",
    async (id, { rejectWithValue }) => {
        try {
            await applicationService.withdrawApplication(id);
            return id;
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// التحقق إن كان قد تقدم على وظيفة
export const checkApplicationForJob = createAsyncThunk(
    "application/checkForJob",
    async (jobId, { rejectWithValue }) => {
        try {
            return await applicationService.getMyApplicationForJob(jobId);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    applications: [],
    currentApplication: null,
    hasApplied: false,
    pagination: {},
    loading: false,
    submitting: false,
    error: null,
    successMessage: null,
};

// =========================================================
// Slice
// =========================================================

const applicationSlice = createSlice({
    name: "application",
    initialState,
    reducers: {
        clearApplicationMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // --- Get My Applications ---
            .addCase(getMyApplications.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMyApplications.fulfilled, (state, action) => {
                state.loading = false;
                state.applications = action.payload.data || action.payload;
                if (action.payload.meta) state.pagination = action.payload.meta;
            })
            .addCase(getMyApplications.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load applications";
            })

            // --- Apply to Job ---
            .addCase(applyToJob.pending, (state) => {
                state.submitting = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(applyToJob.fulfilled, (state, action) => {
                state.submitting = false;
                state.hasApplied = true;
                state.successMessage = "Application submitted successfully!";
                const newApp = action.payload.data || action.payload;
                state.applications.unshift(newApp);
            })
            .addCase(applyToJob.rejected, (state, action) => {
                state.submitting = false;
                state.error = action.payload?.message || "Failed to apply";
            })

            // --- Withdraw Application ---
            .addCase(withdrawApplication.fulfilled, (state, action) => {
                state.applications = state.applications.filter(a => a.id !== action.payload);
                state.hasApplied = false;
                state.successMessage = "Application withdrawn.";
            })

            // --- Check Application For Job ---
            .addCase(checkApplicationForJob.fulfilled, (state, action) => {
                state.hasApplied = !!(action.payload && action.payload.id);
                state.currentApplication = action.payload?.data || action.payload || null;
            });
    },
});

export const { clearApplicationMessages } = applicationSlice.actions;
export default applicationSlice.reducer;
