import Instance from "../axiosConfig";

// =====================================================
// Application Service — الطلبات والتقديمات على الوظائف
// =====================================================

export const applicationService = {
    // جلب جميع طلباتي (التي تقدمت عليها)
    getMyApplications: async (page = 1) => {
        try {
            const response = await Instance.get(`/applications?page=${page}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // جلب تفاصيل طلب محدد
    getApplicationById: async (id) => {
        try {
            const response = await Instance.get(`/applications/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // التقدم لوظيفة (تقديم طلب)
    applyToJob: async (jobId, coverLetter = "") => {
        try {
            const response = await Instance.post("/applications", {
                job_id: jobId,
                cover_letter: coverLetter,
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // التحقق إن كان قد تقدم على وظيفة محددة
    getMyApplicationForJob: async (jobId) => {
        try {
            const response = await Instance.get(`/applications/job/${jobId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // تحديث حالة الطلب (لصاحب الوظيفة)
    updateApplicationStatus: async (id, status) => {
        try {
            const response = await Instance.post(`/applications/${id}/status`, { status });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // سحب الطلب (حذف)
    withdrawApplication: async (id) => {
        try {
            await Instance.delete(`/applications/${id}`);
            return id;
        } catch (error) {
            throw error.response?.data || error;
        }
    },
};

export default applicationService;
