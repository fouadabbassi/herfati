// ============================================================
//  authSlice.js  (FINAL MERGE — 3001 sample logic + Toolkit syntax)
//  Source-of-truth: herfati_updated_with_cursor_withoud_add_git_port3001
//  (classic userAction/userReducer) — logic kept identical, rewritten in
//  Toolkit syntax and using the object-style authService.
// ============================================================
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../api/services/authService";

// ------------------------------------------------------------
//  Async thunks  (mirror of the classic action creators)
// ------------------------------------------------------------
// 1. Login   (loginUser)
export const loginUser = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
    try {
        return await authService.login(data);
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 2. Register (registerUser)
export const registerUser = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
    try {
        return await authService.register(data);
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 3. Logout (logoutUser)
export const logoutUser = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
    try {
        return await authService.logout();
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 4. Get Profile (profileUser  ->  getProfile)
export const profileUser = createAsyncThunk("auth/profile", async (_, { rejectWithValue }) => {
    try {
        return await authService.getProfile();
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 5. Get users list (getUsers)
export const getUsers = createAsyncThunk("auth/getUsers", async (page, { rejectWithValue }) => {
    try {
        return await authService.getAllUsers(page);
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 6. Get user by id (getUserById)
export const getUserById = createAsyncThunk("auth/getUserById", async (id, { rejectWithValue }) => {
    try {
        return await authService.getUserById(id);
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// 7. Update user (updateUserById  ->  updateProfile  [renamed to match what Profile.jsx imports])
export const updateProfile = createAsyncThunk("auth/updateProfile", async (userData, { rejectWithValue }) => {
    try {
        return await authService.updateProfile(userData);
    } catch (err) {
        throw rejectWithValue(err?.response?.data?.message || err.message);
    }
});

// ------------------------------------------------------------
//  Initial state — SAMPLE's fields only (user, isLoggedIn, users, loading, error)
//  (token/session persistence kept minimal like the sample, but token
//   still lives in localStorage via authService — see authService.js)
// ------------------------------------------------------------
const initialState = {
    user: null,        // current logged-in user (replaces sample's userProfile)
    isLoggedIn: false,
    users: [],         // users list (search/public profiles)
    loading: false,
    error: null,
};

// ------------------------------------------------------------
//  Slice
// ------------------------------------------------------------
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // keep a clearAuth that the classic sample had implicitly
        clearAuthError: (state) => {
            state.error = null;
            state.loading = false;
        },
        resetAuth: (state) => {
            state.user = null;
            state.isLoggedIn = false;
            state.users = [];
            state.error = null;
            state.loading = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // ---- Login ----
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload;
                state.isLoggedIn = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Login failed";
            })

            // ---- Register ----
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload;
                state.isLoggedIn = true;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Register failed";
            })

            // ---- Logout ----
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.isLoggedIn = false;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.error = action.payload?.message || "Logout failed";
            })

            // ---- Profile ----
            .addCase(profileUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(profileUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(profileUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load profile";
            })

            // ---- Users list ----
            .addCase(getUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload.data || action.payload;
            })
            .addCase(getUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load users";
            })

            // ---- Single user ----
            .addCase(getUserById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getUserById.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.data || action.payload;
            })
            .addCase(getUserById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load user";
            })

            // ---- Update user ----
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || action.payload;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to update user";
            });
    },
});

export const { clearAuthError, resetAuth } = authSlice.actions;
export default authSlice.reducer;
