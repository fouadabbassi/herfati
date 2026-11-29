import Instance from "../axiosConfig";

/**
 * Build a query string from a params object.
 * Only includes keys with truthy values (skips undefined, null, empty string).
 */
const buildQueryString = (params = {}) => {
    const entries = Object.entries(params).filter(
        ([, v]) => v !== undefined && v !== null && v !== ""
    );
    if (entries.length === 0) return "";
    return "?" + entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
};

/**
 * Fetch a paginated/filtered list of free jobs.
 * @param {Object} params - { page, search, location, employment_type, min_salary, featured, category, sort }
 */
export const fetchJobs = async (params = {}) => {
    try {
        const qs = buildQueryString(params);
        const response = await Instance.get(`/free-jobs${qs}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

/**
 * Fetch a single free job by ID.
 */
export const fetchJobById = async (id) => {
    try {
        const response = await Instance.get(`/free-jobs/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

/**
 * Fetch related jobs (same category suggestions).
 */
export const fetchRelatedJobs = async (jobId) => {
    try {
        const response = await Instance.get(`/free-jobs/related/${jobId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const createJob = async (jobData) => {
    try {
        const response = await Instance.post("/free-jobs", jobData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const updateJob = async (id, jobData) => {
    try {
        const response = await Instance.put(`/free-jobs/${id}`, jobData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const deleteJob = async (id) => {
    try {
        const response = await Instance.delete(`/free-jobs/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};
