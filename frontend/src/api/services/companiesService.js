import Instance from "../axiosConfig";

// =====================================================
// Named-function exports — for the CLASSIC redux sample
// (imported by redux/companyActions.js)
// =====================================================

export const fetchCompanies = async (page = 1) => {
    try {
        const response = await Instance.get(`/companies?page=${page}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchCompanyById = async (id) => {
    try {
        const response = await Instance.get(`/companies/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const createCompany = async (companyData) => {
    try {
        const response = await Instance.post("/companies", companyData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const updateCompany = async (id, companyData) => {
    try {
        const response = await Instance.put(`/companies/${id}`, companyData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const deleteCompany = async (id) => {
    try {
        const response = await Instance.delete(`/companies/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

// =====================================================
// Object export — for the Toolkit slice (companySlice.js)
// =====================================================
export const companyService = {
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

    getById: fetchCompanyById,

    create: createCompany,

    update: updateCompany,

    delete: deleteCompany,

    // Enhancement thunks used by companySlice
    getCompanyJobs: async (id) => {
        try {
            const response = await Instance.get(`/companies/${id}/jobs`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    getCompanyRatings: async (id) => {
        try {
            const response = await Instance.get(`/companies/${id}/ratings`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },
};

export default companyService;
