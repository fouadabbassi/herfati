import Instance from "../axiosConfig";

export const companyService = {
    // 1. Get All Companies (مع البحث)
    getAll: async (page = 1, search = "", location = "") => {
        try {
            const params = { page };
            if (search) params.search = search;
            if (location) params.location = location;
            const response = await Instance.get("/companies", { params });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 2. Get Single Company Details
    getById: async (id) => {
        try {
            const response = await Instance.get(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 3. Create Company
    create: async (companyData) => {
        try {
            const response = await Instance.post("/companies", companyData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 4. Update Company
    update: async (id, companyData) => {
        try {
            const response = await Instance.put(`/companies/${id}`, companyData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 5. Delete Company
    delete: async (id) => {
        try {
            const response = await Instance.delete(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 6. Get Company Jobs (الإضافة التحسينية)
    getCompanyJobs: async (id) => {
        try {
            const response = await Instance.get(`/companies/${id}/jobs`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // 7. Get Company Ratings (الإضافة التحسينية)
    getCompanyRatings: async (id) => {
        try {
            const response = await Instance.get(`/companies/${id}/ratings`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};
