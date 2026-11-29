import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchJobs, createJob, deleteJob } from "../api/services/freeJobsService";

export const getJobs = createAsyncThunk(
    "freeJob/getAll",
    async (page = 1, { rejectWithValue }) => {
        try {
            const response = await fetchJobs(page);
            return response.data || response;
        } catch (err) {
            return rejectWithValue(err?.message || "Failed to fetch jobs");
        }
    }
);

export const createJobAction = createAsyncThunk(
    "freeJob/create",
    async (jobData, { rejectWithValue }) => {
        try {
            const response = await createJob(jobData);
            return response.data || response;
        } catch (err) {
            return rejectWithValue(err?.message || "Failed to create job");
        }
    }
);

export const deleteJobAction = createAsyncThunk(
    "freeJob/delete",
    async (id, { rejectWithValue }) => {
        try {
            await deleteJob(id);
            return id;
        } catch (err) {
            return rejectWithValue(err?.message || "Failed to delete job");
        }
    }
);

const freeJobSlice = createSlice({
    name: "freeJob",
    initialState: {
        jobs: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getJobs.pending, (state) => { state.loading = true; })
            .addCase(getJobs.fulfilled, (state, action) => {
                state.loading = false;
                state.jobs = action.payload;
            })
            .addCase(getJobs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(createJobAction.fulfilled, (state, action) => {
                state.jobs.unshift(action.payload);
            });
    },
});

export default freeJobSlice.reducer;