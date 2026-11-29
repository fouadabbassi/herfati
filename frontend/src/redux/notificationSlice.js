import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { notificationService } from "../api/services/notificationsService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Get All Notifications
export const getNotifications = createAsyncThunk(
    "notification/getAll",
    async (_, { rejectWithValue }) => {
        try {
            return await notificationService.getAll();
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 2. Mark Notification as Read
export const markNotificationRead = createAsyncThunk(
    "notification/markRead",
    async (id, { rejectWithValue }) => {
        try {
            await notificationService.markAsRead(id);
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 3. Get Unread Count
export const getUnreadCount = createAsyncThunk(
    "notification/getUnreadCount",
    async (_, { rejectWithValue }) => {
        try {
            return await notificationService.getUnreadCount();
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 4. Mark All as Read
export const markAllNotificationsRead = createAsyncThunk(
    "notification/markAllRead",
    async (_, { rejectWithValue }) => {
        try {
            await notificationService.markAllAsRead();
            return true;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    notifications: [],
    unreadCount: 0,
    loading: false,
    error: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        receiveRealTimeNotification: (state, action) => {
            const newNotification = action.payload;
            state.notifications.unshift(newNotification);
            state.unreadCount += 1;
        },
        clearNotifications: (state) => {
            state.notifications = [];
            state.unreadCount = 0;
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Get Notifications ---
            .addCase(getNotifications.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getNotifications.fulfilled, (state, action) => {
                state.loading = false;
                const list = Array.isArray(action.payload) ? action.payload : action.payload.data;
                state.notifications = list;
                state.unreadCount = list.filter(n => !n.read_at).length;
            })
            .addCase(getNotifications.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message;
            })

            // --- Mark as Read ---
            .addCase(markNotificationRead.fulfilled, (state, action) => {
                const notificationId = action.payload;
                const notification = state.notifications.find(n => n.id === notificationId);
                if (notification && !notification.read_at) {
                    notification.read_at = new Date().toISOString();
                    if (state.unreadCount > 0) {
                        state.unreadCount -= 1;
                    }
                }
            })

            // --- Get Unread Count ---
            .addCase(getUnreadCount.fulfilled, (state, action) => {
                state.unreadCount = action.payload.unread_count || 0;
            })

            // --- Mark All as Read ---
            .addCase(markAllNotificationsRead.fulfilled, (state) => {
                state.unreadCount = 0;
                state.notifications.forEach(n => {
                    n.read_at = new Date().toISOString();
                });
            });
    },
});

export const { receiveRealTimeNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
