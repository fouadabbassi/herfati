import Instance from "../axiosConfig";

// =====================================================
// Named-function exports — for the CLASSIC redux sample
// (imported by redux/ratingActions.js)
// =====================================================

export const fetchAverageRating = async (rateableId, rateableType) => {
    try {
        const response = await Instance.get(
            `/ratings/average?rateable_id=${rateableId}&rateable_type=${rateableType}`
        );
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const createRating = async (ratingData) => {
    try {
        const response = await Instance.post("/ratings", ratingData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// =====================================================
// Object export — for the Toolkit slice (ratingSlice.js)
// =====================================================
export const ratingService = {
    getAverageRating: async (rateableType, rateableId) => {
        return fetchAverageRating(rateableId, rateableType);
    },

    submitRating: createRating,

    getRatingByUser: async (userId) => {
        try {
            const response = await Instance.get(`/ratings/user/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};

export default ratingService;
