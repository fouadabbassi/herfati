import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const mockJobs = [
    {
        id: 1,
        title: "Senior React Developer",
        salary: "15000",
        location: "Casablanca",
        job_image: "",
        description: "We are looking for an expert in React.js...",
        created_at: new Date().toISOString(),
        user_id: { name: "Tech Solutions" }
    },
    {
        id: 2,
        title: "Laravel Backend Engineer",
        salary: "12000",
        location: "Rabat",
        job_image: "",
        description: "API development using Laravel 10...",
        created_at: new Date().toISOString(),
        user_id: { name: "Web Agency" }
    },
    {
        id: 3,
        title: "UI/UX Designer",
        salary: "10000",
        location: "Remote",
        job_image: "",
        description: "Design beautiful interfaces using Figma...",
        created_at: new Date().toISOString(),
        user_id: { name: "Creative Studio" }
    },
    // يمكنك إضافة المزيد هنا
];

export const getJobs = createAsyncThunk("freeJob/getAll", async () => {
    return new Promise((resolve) => setTimeout(() => resolve(mockJobs), 500));
});

export const createJobAction = createAsyncThunk("freeJob/create", async (jobData) => {
    return { ...jobData, id: Date.now(), user_id: { name: "Me" } };
});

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
            .addCase(createJobAction.fulfilled, (state, action) => {
                state.jobs.unshift(action.payload); // إضافة الوظيفة الجديدة للأعلى
            });
    },
});

export default freeJobSlice.reducer;