import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as freeJobsService from "../api/services/freeJobsService";

// =========================================================
// Async Thunks
// =========================================================

/**
 * Fetch paginated / filtered jobs.
 * @param {{ page?, search?, location?, employment_type?, min_salary?, featured?, category?, sort? }} params
 */
export const getJobs = createAsyncThunk(
    "freeJob/getAll",
    async (
        { page = 1, search = "", location = "", employment_type = "", min_salary = "" } = {},
        { rejectWithValue }
    ) => {
        try {
            const params = { page };
            if (search) params.search = search;
            if (location) params.location = location;
            if (employment_type) params.employment_type = employment_type;
            if (min_salary) params.min_salary = min_salary;
            return await freeJobsService.fetchJobs(params);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

/**
 * Fetch a single job by ID.
 */
export const getJobById = createAsyncThunk(
    "freeJob/getOne",
    async (id, { rejectWithValue }) => {
        try {
            return await freeJobsService.fetchJobById(id);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

/**
 * Fetch related jobs for a given job ID (same category suggestions).
 */
export const getRelatedJobs = createAsyncThunk(
    "freeJob/getRelated",
    async (jobId, { rejectWithValue }) => {
        try {
            return await freeJobsService.fetchRelatedJobs(jobId);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

export const createJobAction = createAsyncThunk(
    "freeJob/create",
    async (jobData, { rejectWithValue }) => {
        try {
            return await freeJobsService.createJob(jobData);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

export const updateJobAction = createAsyncThunk(
    "freeJob/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            return await freeJobsService.updateJob(id, data);
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

export const deleteJobAction = createAsyncThunk(
    "freeJob/delete",
    async (id, { rejectWithValue }) => {
        try {
            await freeJobsService.deleteJob(id);
            return id;
        } catch (err) {
            return rejectWithValue(err);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    jobs: [],
    currentJob: null,
    relatedJobs: [],
    pagination: {},
    loading: false,
    detailsLoading: false,
    relatedLoading: false,
    error: null,
    successMessage: null,
};

// =========================================================
// Slice
// =========================================================

const freeJobSlice = createSlice({
    name: "freeJob",
    initialState,
    reducers: {
        clearJobMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        resetCurrentJob: (state) => {
            state.currentJob = null;
            state.relatedJobs = [];
        },
    },
    extraReducers: (builder) => {
        builder
            // --- Get All Jobs ---
            .addCase(getJobs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.jobs = action.payload.data || action.payload;
                if (action.payload.meta) {
                    state.pagination = action.payload.meta;
                }
            })
            .addCase(getJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch jobs";
            })

            // --- Get Single Job ---
            .addCase(getJobById.pending, (state) => {
                state.detailsLoading = true;
                state.error = null;
            })
            .addCase(getJobById.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.currentJob = action.payload.data || action.payload;
            })
            .addCase(getJobById.rejected, (state, action) => {
                state.detailsLoading = false;
                state.error = action.payload?.message || "Failed to fetch job";
            })

            // --- Get Related Jobs ---
            .addCase(getRelatedJobs.pending, (state) => {
                state.relatedLoading = true;
            })
            .addCase(getRelatedJobs.fulfilled, (state, action) => {
                state.relatedLoading = false;
                state.relatedJobs = action.payload.data || action.payload || [];
            })
            .addCase(getRelatedJobs.rejected, (state) => {
                state.relatedLoading = false;
                state.relatedJobs = [];
            })

            // --- Create Job ---
            .addCase(createJobAction.pending, (state) => {
                state.loading = true;
                state.successMessage = null;
                state.error = null;
            })
            .addCase(createJobAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Job posted successfully!";
                const newJob = action.payload.data || action.payload;
                state.jobs.unshift(newJob);
            })
            .addCase(createJobAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to create job";
            })

            // --- Update Job ---
            .addCase(updateJobAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Job updated successfully!";
                const updatedJob = action.payload.data || action.payload;
                const index = state.jobs.findIndex((j) => j.id === updatedJob.id);
                if (index !== -1) state.jobs[index] = updatedJob;
                if (state.currentJob && state.currentJob.id === updatedJob.id) {
                    state.currentJob = updatedJob;
                }
            })

            // --- Delete Job ---
            .addCase(deleteJobAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Job deleted successfully!";
                state.jobs = state.jobs.filter((j) => j.id !== action.payload);
                if (state.currentJob && state.currentJob.id === action.payload) {
                    state.currentJob = null;
                }
            });
    },
});

export const { clearJobMessages, resetCurrentJob } = freeJobSlice.actions;
export default freeJobSlice.reducer;
