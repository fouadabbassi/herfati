import Instance from "../axiosConfig";

export const notificationService = {
    // 1. Get All Notifications
    getAll: async () => {
        try {
            const response = await Instance.get("/notifications");
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 2. Mark Notification as Read
    markAsRead: async (id) => {
        try {
            const response = await Instance.post(`/notifications/${id}/read`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 3. Get Notification by Id
    getById: async (id) => {
        try {
            const response = await Instance.get(`/notifications/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};
