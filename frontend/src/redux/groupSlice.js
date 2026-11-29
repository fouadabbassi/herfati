import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { groupService } from "../api/services/groupeService";

// =========================================================
// Async Thunks (Actions)
// =========================================================

// 1. Get All Groups
export const getGroups = createAsyncThunk(
    "group/getAll",
    async ({ page = 1, search = "", location = "", field = "" } = {}, { rejectWithValue }) => {
        try {
            return await groupService.getAll(page, search, location, field);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 2. Get Single Group
export const getGroupById = createAsyncThunk(
    "group/getOne",
    async (id, { rejectWithValue }) => {
        try {
            return await groupService.getById(id);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 3. Create Group
export const createGroupAction = createAsyncThunk(
    "group/create",
    async (data, { rejectWithValue }) => {
        try {
            return await groupService.create(data);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 4. Update Group
export const updateGroupAction = createAsyncThunk(
    "group/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            return await groupService.update(id, data);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 5. Delete Group
export const deleteGroupAction = createAsyncThunk(
    "group/delete",
    async (id, { rejectWithValue }) => {
        try {
            await groupService.delete(id);
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 6. Invite Member
export const inviteMemberAction = createAsyncThunk(
    "group/invite",
    async ({ groupId, user_id }, { rejectWithValue }) => {
        try {
            return await groupService.inviteMember(groupId, user_id);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 7. Accept Invite
export const acceptInviteAction = createAsyncThunk(
    "group/accept",
    async (groupId, { rejectWithValue }) => {
        try {
            return await groupService.acceptInvite(groupId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 7b. Join Group (POST /group-members with group_id)
export const joinGroupAction = createAsyncThunk(
    "group/join",
    async (groupId, { rejectWithValue }) => {
        try {
            return await groupService.joinGroup(groupId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 8. Remove Member (Leave/Kick)
export const removeMemberAction = createAsyncThunk(
    "group/removeMember",
    async (memberId, { rejectWithValue }) => {
        try {
            await groupService.removeMember(memberId);
            return memberId;
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 9. Get Group Members (Enhancement)
export const getGroupMembers = createAsyncThunk(
    "group/getMembers",
    async (groupId, { rejectWithValue }) => {
        try {
            return await groupService.getGroupMembers(groupId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// 10. Get Group Ratings (Enhancement)
export const getGroupRatings = createAsyncThunk(
    "group/getRatings",
    async (groupId, { rejectWithValue }) => {
        try {
            return await groupService.getGroupRatings(groupId);
        } catch (err) {
            return rejectWithValue(err.response?.data);
        }
    }
);

// =========================================================
// Initial State
// =========================================================

const initialState = {
    groups: [],             // القائمة الرئيسية
    currentGroup: null,     // المجموعة المعروضة حالياً
    
    // البيانات المرتبطة بالمجموعة الحالية
    groupMembers: [],       // قائمة الأعضاء
    groupRatings: [],       // قائمة التقييمات
    averageRating: null,    // متوسط التقييم
    
    pagination: {},
    
    // حالات التحميل
    loading: false,         // تحميل عام
    membersLoading: false,  // تحميل الأعضاء
    inviteLoading: false,   // تحميل عملية الدعوة
    
    error: null,
    successMessage: null,
};

// =========================================================
// Slice & Reducers
// =========================================================

const groupSlice = createSlice({
    name: "group",
    initialState,
    reducers: {
        clearGroupMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        },
        resetCurrentGroup: (state) => {
            state.currentGroup = null;
            state.groupMembers = [];
            state.groupRatings = [];
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Get All Groups ---
            .addCase(getGroups.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getGroups.fulfilled, (state, action) => {
                state.loading = false;
                state.groups = action.payload.data || action.payload;
                if (action.payload.meta) state.pagination = action.payload.meta;
            })
            .addCase(getGroups.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch groups";
            })

            // --- Get Single Group ---
            .addCase(getGroupById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getGroupById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentGroup = action.payload.data || action.payload;
            })
            .addCase(getGroupById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message;
            })

            // --- Create Group ---
            .addCase(createGroupAction.pending, (state) => {
                state.loading = true;
                state.successMessage = null;
            })
            .addCase(createGroupAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Group created successfully!";
                state.groups.unshift(action.payload.data || action.payload);
            })
            .addCase(createGroupAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to create group";
            })

            // --- Update Group ---
            .addCase(updateGroupAction.pending, (state) => {
                state.loading = true;
                state.successMessage = null;
            })
            .addCase(updateGroupAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Group updated successfully!";
                const updatedGroup = action.payload.data || action.payload;
                
                // تحديث القائمة
                const index = state.groups.findIndex(g => g.id === updatedGroup.id);
                if (index !== -1) state.groups[index] = updatedGroup;
                // تحديث العرض الحالي
                if (state.currentGroup && state.currentGroup.id === updatedGroup.id) {
                    state.currentGroup = updatedGroup;
                }
            })
            .addCase(updateGroupAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to update group";
            })

            // --- Delete Group ---
            .addCase(deleteGroupAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "Group deleted successfully!";
                state.groups = state.groups.filter(g => g.id !== action.payload);
                if (state.currentGroup && state.currentGroup.id === action.payload) {
                    state.currentGroup = null;
                }
            })

            // --- Invite Member ---
            .addCase(inviteMemberAction.pending, (state) => {
                state.inviteLoading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(inviteMemberAction.fulfilled, (state) => {
                state.inviteLoading = false;
                state.successMessage = "Invitation sent successfully!";
            })
            .addCase(inviteMemberAction.rejected, (state, action) => {
                state.inviteLoading = false;
                state.error = action.payload?.message || "Failed to send invitation";
            })

            // --- Accept Invite ---
            .addCase(acceptInviteAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(acceptInviteAction.fulfilled, (state) => {
                state.loading = false;
                state.successMessage = "You have successfully joined the group!";
            })
            .addCase(acceptInviteAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to join group";
            })

            // --- Join Group (POST /group-members) ---
            .addCase(joinGroupAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(joinGroupAction.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = "You have successfully joined the group!";
                // Refresh members after joining
                state.groupMembers = action.payload.data || action.payload;
            })
            .addCase(joinGroupAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to join group";
            })

            // --- Get Members ---
            .addCase(getGroupMembers.pending, (state) => {
                state.membersLoading = true;
            })
            .addCase(getGroupMembers.fulfilled, (state, action) => {
                state.membersLoading = false;
                state.groupMembers = action.payload.data || action.payload;
            })
            .addCase(getGroupMembers.rejected, (state) => {
                state.membersLoading = false;
            })

            // --- Remove Member ---
            .addCase(removeMemberAction.fulfilled, (state, action) => {
                state.successMessage = "Member removed successfully";
                state.groupMembers = state.groupMembers.filter(m => m.id !== action.payload);
            })

            // --- Get Ratings ---
            .addCase(getGroupRatings.pending, (state) => {
                state.error = null;
            })
            .addCase(getGroupRatings.fulfilled, (state, action) => {
                state.groupRatings = action.payload.data || action.payload;
                // Store average from the /ratings/average endpoint
                const average = Array.isArray(action.payload?.data)
                    ? action.payload.data
                    : action.payload;
                state.averageRating =
                    typeof average?.average === "number"
                        ? average.average
                        : typeof action.payload?.average === "number"
                        ? action.payload.average
                        : null;
            })
            .addCase(getGroupRatings.rejected, (state, action) => {
                state.error = action.payload?.message || "Failed to fetch ratings";
            });
    },
});

export const { clearGroupMessages, resetCurrentGroup } = groupSlice.actions;
export default groupSlice.reducer;