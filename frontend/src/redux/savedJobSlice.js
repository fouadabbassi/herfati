import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { savedJobService } from "../api/services/savedJobService";

// =========================================================
// Async Thunks
// =========================================================

// جلب الوظائف المحفوظة
export const getSavedJobs = createAsyncThunk(
    "savedJob/getAll",
    async (_, { rejectWithValue }) => {
        try {
            return await savedJobService.getSavedJobs();
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// حفظ وظيفة
export const saveJob = createAsyncThunk(
    "savedJob/save",
    async (jobId, { rejectWithValue }) => {
        try {
            return await savedJobService.saveJob(jobId);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// إلغاء حفظ وظيفة
export const unsaveJob = createAsyncThunk(
    "savedJob/unsave",
    async ({ savedJobId, jobId }, { rejectWithValue }) => {
        try {
            await savedJobService.unsaveJob(savedJobId);
            return { savedJobId, jobId };
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// التحقق إن كانت محفوظة
export const checkIfSaved = createAsyncThunk(
    "savedJob/checkSaved",
    async (jobId, { rejectWithValue }) => {
        try {
            return await savedJobService.isJobSaved(jobId);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    savedJobs: [],
    isJobSaved: false,
    loading: false,
    saving: false,
    error: null,
    successMessage: null,
};

// =========================================================
// Slice
// =========================================================

const savedJobSlice = createSlice({
    name: "savedJob",
    initialState,
    reducers: {
        clearSavedJobMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        resetJobSavedState: (state) => {
            state.isJobSaved = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // --- Get Saved Jobs ---
            .addCase(getSavedJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getSavedJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.savedJobs = action.payload.data || action.payload;
            })
            .addCase(getSavedJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load saved jobs";
            })

            // --- Save Job ---
            .addCase(saveJob.pending, (state) => {
                state.saving = true;
                state.error = null;
            })
            .addCase(saveJob.fulfilled, (state, action) => {
                state.saving = false;
                state.isJobSaved = true;
                state.successMessage = "Job saved!";
                const savedEntry = action.payload.data || action.payload;
                state.savedJobs.unshift(savedEntry);
            })
            .addCase(saveJob.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload?.message || "Failed to save job";
            })

            // --- Unsave Job ---
            .addCase(unsaveJob.fulfilled, (state, action) => {
                state.isJobSaved = false;
                state.savedJobs = state.savedJobs.filter(
                    (s) => s.id !== action.payload.savedJobId
                );
                state.successMessage = "Job removed from saved.";
            })

            // --- Check If Saved ---
            .addCase(checkIfSaved.fulfilled, (state, action) => {
                state.isJobSaved = action.payload.saved || false;
            });
    },
});

export const { clearSavedJobMessages, resetJobSavedState } = savedJobSlice.actions;
export default savedJobSlice.reducer;
