import Instance from "../axiosConfig";

// =====================================================
// Named-function exports — for the CLASSIC redux sample
// (imported by redux/notificationActions.js)
// =====================================================

export const fetchNotifications = async (page) => {
    try {
        const response = await Instance.get(`/notifications?page=${page}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const getNotificationById = async (id) => {
    try {
        const response = await Instance.get(`/notifications/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const markNotificationAsRead = async (id) => {
    try {
        const response = await Instance.post(`/notifications/${id}/read`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// =====================================================
// Object export — for the Toolkit slice (notificationSlice.js)
// =====================================================
export const notificationService = {
    getAll: async (page) => {
        try {
            const url = page ? `/notifications?page=${page}` : `/notifications`;
            const response = await Instance.get(url);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    markAsRead: markNotificationAsRead,

    getById: getNotificationById,

    // عدد الإشعارات غير المقروءة
    getUnreadCount: async () => {
        try {
            const response = await Instance.get("/notifications/unread-count");
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // تعليم جميع الإشعارات كمقروءة
    markAllAsRead: async () => {
        try {
            const response = await Instance.post("/notifications/read-all");
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};

export default notificationService;
