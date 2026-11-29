import Instance from "../axiosConfig";

// =====================================================
// Saved Jobs Service — حفظ وإلغاء حفظ الوظائف
// =====================================================

export const savedJobService = {
    // جلب جميع الوظائف المحفوظة
    getSavedJobs: async () => {
        try {
            const response = await Instance.get("/saved-jobs");
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // حفظ وظيفة
    saveJob: async (jobId) => {
        try {
            const response = await Instance.post("/saved-jobs", { job_id: jobId });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // إلغاء حفظ وظيفة
    unsaveJob: async (savedJobId) => {
        try {
            await Instance.delete(`/saved-jobs/${savedJobId}`);
            return savedJobId;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // التحقق إن كانت وظيفة محفوظة
    isJobSaved: async (jobId) => {
        try {
            const response = await Instance.get(`/saved-jobs/is-saved/${jobId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },
};

export default savedJobService;
