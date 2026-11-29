import Instance from "../axiosConfig";

export const ratingService = {
    // 1. Get Average Rating
    // تقبل: { rateableType: "App\Models\Company", rateableId: 1 }
    getAverageRating: async (rateableType, rateableId) => {
        try {
            const response = await Instance.get("/ratings/average", {
                params: {
                    rateable_id: rateableId,
                    rateable_type: rateableType,
                },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 2. Submit Rating
    submitRating: async (ratingData) => {
        try {
            const response = await Instance.post("/ratings", ratingData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};
