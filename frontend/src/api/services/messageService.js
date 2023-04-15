import Instance from "../axiosConfig";

// =====================================================
// Named-function exports — for the CLASSIC redux sample
// (imported by redux/messageActions.js)
// =====================================================

export const fetchUsers = async (page) => {
    try {
        const response = await Instance.get(`/messages?page=${page}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchMessages = async (userId, page) => {
    try {
        const response = await Instance.get(`/messages/${userId}?page=${page}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const createMessage = async (messageData) => {
    try {
        const response = await Instance.post(`/messages`, messageData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// =====================================================
// Object export — for the Toolkit slice (messageSlice.js)
// =====================================================
export const messageService = {
    getConversations: async () => {
        try {
            const response = await Instance.get(`/messages/conversations`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    getMessagesWithUser: async (userId) => {
        try {
            const response = await Instance.get(`/messages/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    sendMessage: async (messageData) => {
        try {
            const response = await Instance.post(`/messages`, messageData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};

export default messageService;
