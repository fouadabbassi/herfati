import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { messageService } from "../api/services/messageService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Get All Conversations (Sidebar)
export const getConversations = createAsyncThunk(
    "message/getConversations",
    async (_, { rejectWithValue }) => {
        try {
            return await messageService.getConversations();
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 2. Get Messages with specific User (Active Chat)
export const getMessagesWithUser = createAsyncThunk(
    "message/getWithUser",
    async (userId, { rejectWithValue }) => {
        try {
            return await messageService.getMessagesWithUser(userId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 3. Send Message
export const sendMessage = createAsyncThunk(
    "message/send",
    async ({ receiver_id, message }, { rejectWithValue }) => {
        try {
            return await messageService.sendMessage({ receiver_id, message });
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    conversations: [],      // قائمة المستخدمين الذين تتحدث معهم
    activeChatUser: null,   // المستخدم المفتوحة محادثته حالياً (بياناته)
    activeMessages: [],     // قائمة رسائل المحادثة المفتوحة
    
    // حالات التحميل
    loadingConversations: false,
    loadingMessages: false,
    sendingMessage: false,  // حالة خاصة لزر الإرسال
    
    error: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const messageSlice = createSlice({
    name: "message",
    initialState,
    reducers: {
        // تحديد المحادثة النشطة حالياً
        setActiveChat: (state, action) => {
            // action.payload should be the user object
            state.activeChatUser = action.payload;
            // تنظيف الرسائل القديمة عند تغيير المحادثة لتجنب الوميض
            state.activeMessages = []; 
        },
        
        // لاستقبال الرسائل الفورية (Pusher/Echo) مستقبلاً
        receiveRealTimeMessage: (state, action) => {
            const newMessage = action.payload;
            // إذا كانت الرسالة تابعة للمحادثة المفتوحة، أضفها
            if (state.activeChatUser && 
               (newMessage.sender_id === state.activeChatUser.id || newMessage.receiver_id === state.activeChatUser.id)) {
                state.activeMessages.push(newMessage);
            }
            // تحديث آخر رسالة في قائمة المحادثات (اختياري)
            // Logic to update conversation preview...
        }
    },
    extraReducers: (builder) => {
        builder
            // --- 1. Get Conversations ---
            .addCase(getConversations.pending, (state) => {
                state.loadingConversations = true;
                state.error = null;
            })
            .addCase(getConversations.fulfilled, (state, action) => {
                state.loadingConversations = false;
                state.conversations = action.payload.data || action.payload;
            })
            .addCase(getConversations.rejected, (state, action) => {
                state.loadingConversations = false;
                state.error = action.payload?.message;
            })

            // --- 2. Get Messages With User ---
            .addCase(getMessagesWithUser.pending, (state) => {
                state.loadingMessages = true;
                state.error = null;
            })
            .addCase(getMessagesWithUser.fulfilled, (state, action) => {
                state.loadingMessages = false;
                // نفترض أن الباكند يعيد مصفوفة الرسائل مباشرة أو داخل data
                state.activeMessages = action.payload.data || action.payload;
            })
            .addCase(getMessagesWithUser.rejected, (state, action) => {
                state.loadingMessages = false;
                state.error = action.payload?.message;
            })

            // --- 3. Send Message ---
            .addCase(sendMessage.pending, (state) => {
                state.sendingMessage = true;
                state.error = null;
            })
            .addCase(sendMessage.fulfilled, (state, action) => {
                state.sendingMessage = false;
                const newMessage = action.payload.data || action.payload;
                
                // إضافة الرسالة فوراً للمحادثة الحالية
                state.activeMessages.push(newMessage);

                // تحديث القائمة الجانبية (اختياري لتحسين التجربة)
                // يمكن نقل المحادثة للأعلى وتحديث نص آخر رسالة
            })
            .addCase(sendMessage.rejected, (state, action) => {
                state.sendingMessage = false;
                state.error = action.payload?.message || "Failed to send message";
            });
    },
});

export const { setActiveChat, receiveRealTimeMessage } = messageSlice.actions;
export default messageSlice.reducer;