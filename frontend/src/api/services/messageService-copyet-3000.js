import Instance from "../axiosConfig";

export const messageService = {
    // 1. Get All Conversations (Sidebar)
    getConversations: async () => {
        try {
            const response = await Instance.get("/messages");
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 2. Get Messages with specific User (Active Chat)
    getMessagesWithUser: async (userId) => {
        try {
            const response = await Instance.get(`/messages/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 3. Send Message
    sendMessage: async (messageData) => {
        try {
            const response = await Instance.post("/messages", messageData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};
