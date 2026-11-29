import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../api/services/authService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Login
export const loginUser = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
    try { return await authService.login(data); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 2. Register
export const registerUser = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
    try { return await authService.register(data); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 3. Logout
export const logoutUser = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
    try { return await authService.logout(); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 4. Change Password
export const changePassword = createAsyncThunk("auth/changePassword", async (data, { rejectWithValue }) => {
    try { return await authService.changePassword(data); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 5. Forgot Password (طلب الرابط)
export const forgotPassword = createAsyncThunk("auth/forgotPassword", async (email, { rejectWithValue }) => {
    try { return await authService.forgotPassword(email); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 6. Reset Password (تعيين الجديدة)
export const resetPassword = createAsyncThunk("auth/resetPassword", async (data, { rejectWithValue }) => {
    try { return await authService.resetPassword(data); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 7. Get Profile (Current User)
export const profileUser = createAsyncThunk("auth/profile", async (_, { rejectWithValue }) => {
    try { return await authService.getProfile(); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 8. Update Profile
export const updateProfile = createAsyncThunk("auth/updateProfile", async (data, { rejectWithValue }) => {
    try { return await authService.updateProfile(data); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 9. Get All Users (Public List)
export const getUsers = createAsyncThunk("auth/getAllUsers", async (page, { rejectWithValue }) => {
    try { return await authService.getAllUsers(page); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 10. Get Single User (Public Profile)
export const getUserById = createAsyncThunk("auth/getUserById", async (id, { rejectWithValue }) => {
    try { return await authService.getUserById(id); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// 11. Dashboard Stats
export const getDashboardStats = createAsyncThunk("auth/getDashboardStats", async (_, { rejectWithValue }) => {
    try { return await authService.getDashboardStats(); } 
    catch (err) { return rejectWithValue(err.response?.data); }
});

// =========================================================
// Initial State
// =========================================================

const initialState = {
    // بيانات الجلسة
    user: null,             // المستخدم المسجل حالياً (Me)
    token: localStorage.getItem("Acces_Token") || null,
    isLoggedIn: !!localStorage.getItem("Acces_Token"),
    
    // بيانات عامة
    users: [],              // قائمة المستخدمين (للبحث)
    selectedUser: null,     // تفاصيل مستخدم محدد (عند زيارة بروفايل شخص آخر)
    pagination: {},         // للتقسيم الصفحات
    
    // إحصائيات لوحة التحكم
    dashboardStats: null,
    
    // حالات النظام
    loading: false,         // مؤشر التحميل العام
    profileLoading: false,  // مؤشر تحميل خاص بالبروفايل لتجنب الوميض
    error: null,            // رسائل الخطأ
    successMessage: null,   // رسائل النجاح
    status: 'idle',         // حالة الطلب (idle, loading, succeeded, failed)
};

// =========================================================
// Slice & Reducers
// =========================================================

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearAuthMessages: (state) => {
            state.error = null;
            state.successMessage = null;
            state.status = 'idle';
        },
        resetAuth: (state) => {
            state.user = null;
            state.token = null;
            state.isLoggedIn = false;
            localStorage.removeItem("Acces_Token");
        }
    },
    extraReducers: (builder) => {
        builder
            // --- 1. Login ---
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload;
                state.token = action.payload.token;
                state.isLoggedIn = true;
                if(action.payload.token) localStorage.setItem("Acces_Token", action.payload.token);
            })

            // --- 2. Register ---
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload;
                state.token = action.payload.token;
                state.isLoggedIn = true;
                if(action.payload.token) localStorage.setItem("Acces_Token", action.payload.token);
                state.successMessage = "Account created successfully!";
            })

            // --- 3. Logout ---
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.isLoggedIn = false;
                localStorage.removeItem("Acces_Token");
            })

            // --- 4. Change Password ---
            .addCase(changePassword.fulfilled, (state) => {
                state.loading = false;
                state.successMessage = "Password changed successfully.";
            })

            // --- 5. Forgot Password ---
            .addCase(forgotPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = action.payload.status || "Reset link sent to your email.";
            })

            // --- 6. Reset Password ---
            .addCase(resetPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = action.payload.status || "Password has been reset.";
            })

            // --- 7. Get Profile (Me) ---
            .addCase(profileUser.pending, (state) => { state.profileLoading = true; })
            .addCase(profileUser.fulfilled, (state, action) => {
                state.profileLoading = false;
                state.user = action.payload;
            })
            .addCase(profileUser.rejected, (state) => { state.profileLoading = false; })

            // --- 8. Update Profile ---
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload.data; // تحديث البيانات فوراً
                state.successMessage = "Profile updated successfully.";
            })

            // --- 9. Get Users List ---
            .addCase(getUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload.data;
                state.pagination = action.payload.meta;
            })

            // --- 10. Get Single User (Public View) ---
            .addCase(getUserById.pending, (state) => {
                state.loading = true;
                state.selectedUser = null; // تفريغ القديم
            })
            .addCase(getUserById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedUser = action.payload.data || action.payload;
            })

            // --- 11. Dashboard Stats ---
            .addCase(getDashboardStats.pending, (state) => {
                state.loading = true;
            })
            .addCase(getDashboardStats.fulfilled, (state, action) => {
                state.loading = false;
                state.dashboardStats = action.payload;
            })

            // --- Shared Loading & Error Handling ---
            .addMatcher(
                (action) => action.type.startsWith("auth/") && action.type.endsWith("/pending"),
                (state) => {
                    state.loading = true;
                    state.error = null;
                    state.successMessage = null;
                    state.status = 'loading';
                }
            )
            .addMatcher(
                (action) => action.type.startsWith("auth/") && action.type.endsWith("/rejected"),
                (state, action) => {
                    state.loading = false;
                    state.status = 'failed';
                    // استخراج رسالة الخطأ من استجابة Laravel القياسية
                    state.error = action.payload?.message || action.payload?.error || "An unexpected error occurred.";
                }
            );
    },
});

export const { clearAuthMessages, resetAuth } = authSlice.actions;
export default authSlice.reducer;