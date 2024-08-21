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
            return id; // نعيد الـ ID لتحديث الحالة محلياً
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    notifications: [],      // قائمة الإشعارات
    unreadCount: 0,         // عدد الإشعارات غير المقروءة (للجرس الأحمر)
    
    loading: false,         // حالة التحميل
    error: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        // Reducer لاستقبال إشعار فوري (Real-time / Pusher)
        receiveRealTimeNotification: (state, action) => {
            const newNotification = action.payload;
            state.notifications.unshift(newNotification); // إضافة للأعلى
            state.unreadCount += 1; // زيادة العداد
        },
        
        // تنظيف الإشعارات (مثلاً عند الخروج)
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
                // نفترض أن الباكند يعيد مصفوفة أو { data: [] }
                const list = Array.isArray(action.payload) ? action.payload : action.payload.data;
                state.notifications = list;
                
                // حساب عدد غير المقروءة تلقائياً بناءً على حقل read_at
                // (read_at === null يعني غير مقروء)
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
                
                // إذا وجدنا الإشعار وكان غير مقروء سابقاً
                if (notification && !notification.read_at) {
                    notification.read_at = new Date().toISOString(); // تحديث التاريخ محلياً
                    if (state.unreadCount > 0) {
                        state.unreadCount -= 1; // إنقاص العداد فوراً
                    }
                }
            });
    },
});

export const { receiveRealTimeNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;