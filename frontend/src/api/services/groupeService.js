import Instance from "../axiosConfig";

// =====================================================
// Named-function exports — for the CLASSIC redux sample
// (imported by redux/groupActions.js)
// =====================================================

// Get All Groups — classic: fetchGroups(page)
export const fetchGroups = async (page = 1) => {
    try {
        const response = await Instance.get(`/groups/?page=${page}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchGroupById = async (id) => {
    try {
        const response = await Instance.get(`/groups/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const createGroup = async (groupData) => {
    try {
        const response = await Instance.post("/groups", groupData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const updateGroup = async (id, groupData) => {
    try {
        const response = await Instance.put(`/groups/${id}`, groupData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const deleteGroup = async (id) => {
    try {
        const response = await Instance.delete(`/groups/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// classic signature: inviteMember(groupId, userId)
export const inviteMember = async (id, userId) => {
    try {
        const response = await Instance.post(`/groups/${id}/invite`, { user_id: userId });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// classic signature: acceptInvite(groupId, userId)
export const acceptInvite = async (id, userId) => {
    try {
        const response = await Instance.post(`/groups/${id}/accept`, { user_id: userId });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// =====================================================
// Object export — for the Toolkit slices (groupSlice.js)
// (imports { groupService })
// =====================================================
export const groupService = {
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

    getById: fetchGroupById,

    create: createGroup,

    update: updateGroup,

    delete: async (id) => {
        try {
            const response = await Instance.delete(`/groups/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    inviteMember: async (groupId, user_id) => {
        try {
            const response = await Instance.post(`/groups/${groupId}/invite`, { user_id });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    acceptInvite: async (groupId) => {
        try {
            const response = await Instance.post(`/groups/${groupId}/accept`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    joinGroup: async (groupId) => {
        try {
            const response = await Instance.post("/group-members", { group_id: groupId });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    removeMember: async (memberId) => {
        try {
            const response = await Instance.delete(`/group-members/${memberId}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    getGroupMembers: async (groupId) => {
        try {
            const response = await Instance.get(`/groups/${groupId}/members`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    getGroupRatings: async (groupId) => {
        try {
            const response = await Instance.get("/ratings/average", {
                params: { rateable_id: groupId, rateable_type: "App\\Models\\Group" },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};

export default groupService;
