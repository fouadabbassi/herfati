import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { companyService } from "../api/services/companiesService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Get All Companies (مع البحث)
export const getCompanies = createAsyncThunk(
    "company/getAll",
    async ({ page = 1, search = "", location = "" } = {}, { rejectWithValue }) => {
        try {
            return await companyService.getAll(page, search, location);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 2. Get Single Company Details
export const getCompanyById = createAsyncThunk(
    "company/getOne",
    async (id, { rejectWithValue }) => {
        try {
            return await companyService.getById(id);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 3. Create Company
export const createCompany = createAsyncThunk(
    "company/create",
    async (data, { rejectWithValue }) => {
        try {
            return await companyService.create(data);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 4. Update Company
export const updateCompany = createAsyncThunk(
    "company/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            return await companyService.update(id, data);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 5. Delete Company
export const deleteCompany = createAsyncThunk(
    "company/delete",
    async (id, { rejectWithValue }) => {
        try {
            await companyService.delete(id);
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 6. Get Company Jobs (الإضافة التحسينية)
export const getCompanyJobs = createAsyncThunk(
    "company/getJobs",
    async (id, { rejectWithValue }) => {
        try {
            return await companyService.getCompanyJobs(id);
        } catch (err) {
            // لا نوقف التطبيق إذا فشل جلب الوظائف، فقط نعيد مصفوفة فارغة أو الخطأ
            return rejectWithValue(err.response?.data);
        }
    }
);

// 7. Get Company Ratings (الإضافة التحسينية)
export const getCompanyRatings = createAsyncThunk(
    "company/getRatings",
    async (id, { rejectWithValue }) => {
        try {
            return await companyService.getCompanyRatings(id);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    // البيانات الأساسية
    companies: [],          // القائمة الرئيسية للشركات
    currentCompany: null,   // الشركة المعروضة حالياً
    
    // البيانات المرتبطة (Relations)
    companyJobs: [],        // وظائف الشركة الحالية
    companyRatings: [],     // تقييمات الشركة الحالية
    
    // بيانات الصفحات
    pagination: {},
    
    // مؤشرات الحالة
    loading: false,         // تحميل عام
    detailsLoading: false,  // تحميل خاص بالتفاصيل
    jobsLoading: false,     // تحميل الوظائف المرتبطة
    
    // الرسائل
    error: null,
    successMessage: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const companySlice = createSlice({
    name: "company",
    initialState,
    reducers: {
        // تنظيف الرسائل
        clearCompanyMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        // إعادة تعيين الشركة الحالية عند الخروج من الصفحة
        resetCurrentCompany: (state) => {
            state.currentCompany = null;
            state.companyJobs = [];
            state.companyRatings = [];
        }
    },
    extraReducers: (builder) => {
        builder
            // --- 1. Get All Companies ---
            .addCase(getCompanies.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCompanies.fulfilled, (state, action) => {
                state.loading = false;
                state.companies = action.payload.data || action.payload;
                if (action.payload.meta) {
                    state.pagination = action.payload.meta;
                }
            })
            .addCase(getCompanies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch companies";
            })

            // --- 2. Get Single Company ---
            .addCase(getCompanyById.pending, (state) => {
                state.detailsLoading = true;
                state.error = null;
            })
            .addCase(getCompanyById.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.currentCompany = action.payload.data || action.payload;
            })
            .addCase(getCompanyById.rejected, (state, action) => {
                state.detailsLoading = false;
                state.error = action.payload?.message;
            })

            // --- 3. Create Company ---
            .addCase(createCompany.pending, (state) => {
                state.loading = true;
                state.successMessage = null;
                state.error = null;
            })
            .addCase(createCompany.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Company created successfully!";
                // إضافة الشركة الجديدة للقائمة فوراً
                const newCompany = action.payload.data || action.payload;
                state.companies.unshift(newCompany);
            })
            .addCase(createCompany.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to create company";
            })

            // --- 4. Update Company ---
            .addCase(updateCompany.pending, (state) => {
                state.loading = true;
                state.successMessage = null;
                state.error = null;
            })
            .addCase(updateCompany.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Company updated successfully!";
                const updatedCompany = action.payload.data || action.payload;
                
                // تحديث في القائمة الرئيسية
                const index = state.companies.findIndex(c => c.id === updatedCompany.id);
                if (index !== -1) {
                    state.companies[index] = updatedCompany;
                }
                // تحديث في العرض الحالي
                if (state.currentCompany && state.currentCompany.id === updatedCompany.id) {
                    state.currentCompany = updatedCompany;
                }
            })
            .addCase(updateCompany.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to update company";
            })

            // --- 5. Delete Company ---
            .addCase(deleteCompany.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteCompany.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Company deleted successfully!";
                // حذف من القائمة
                state.companies = state.companies.filter(c => c.id !== action.payload);
                // إذا كنا نعرض تفاصيل الشركة المحذوفة، نفرغها
                if (state.currentCompany && state.currentCompany.id === action.payload) {
                    state.currentCompany = null;
                }
            })
            .addCase(deleteCompany.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to delete company";
            })

            // --- 6. Get Company Jobs (Relations) ---
            .addCase(getCompanyJobs.pending, (state) => {
                state.jobsLoading = true;
            })
            .addCase(getCompanyJobs.fulfilled, (state, action) => {
                state.jobsLoading = false;
                state.companyJobs = action.payload.data || action.payload;
            })
            .addCase(getCompanyJobs.rejected, (state) => {
                state.jobsLoading = false;
                // لا نضع error global هنا لكي لا نخفي تفاصيل الشركة الأساسية
            })

            // --- 7. Get Company Ratings (Relations) ---
            .addCase(getCompanyRatings.fulfilled, (state, action) => {
                state.companyRatings = action.payload.data || action.payload;
            });
    },
});

export const { clearCompanyMessages, resetCurrentCompany } = companySlice.actions;
export default companySlice.reducer;