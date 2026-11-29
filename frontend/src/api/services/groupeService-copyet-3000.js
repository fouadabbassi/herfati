import Instance from "../axiosConfig";

export const groupService = {
    // 1. Get All Groups
    getAll: async (page = 1, search = "", location = "", field = "") => {
        try {
            const params = { page };
            if (search) params.search = search;
            if (location) params.location = location;
            if (field) params.field = field;
            const response = await Instance.get("/groups", { params });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 2. Get Single Group
    getById: async (id) => {
        try {
            const response = await Instance.get(`/groups/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 3. Create Group
    create: async (groupData) => {
        try {
            const response = await Instance.post("/groups", groupData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 4. Update Group
    update: async (id, groupData) => {
        try {
            const response = await Instance.put(`/groups/${id}`, groupData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 5. Delete Group
    delete: async (id) => {
        try {
            const response = await Instance.delete(`/groups/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 6. Invite Member
    inviteMember: async (groupId, email) => {
        try {
            const response = await Instance.post(`/groups/${groupId}/invite`, { email });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 7. Accept Invite
    acceptInvite: async (groupId) => {
        try {
            const response = await Instance.post(`/groups/${groupId}/accept`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 8. Remove Member (Leave/Kick)
    removeMember: async (memberId) => {
        try {
            const response = await Instance.delete(`/group-members/${memberId}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 9. Get Group Members (Enhancement)
    getGroupMembers: async (groupId) => {
        try {
            const response = await Instance.get(`/groups/${groupId}/members`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 10. Get Group Ratings (Enhancement)
    getGroupRatings: async (groupId) => {
        try {
            const response = await Instance.get(`/groups/${groupId}/ratings`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};
