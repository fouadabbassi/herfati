import axios from "axios";

// Stateless Bearer authentication only: no cookies and no CSRF/XSRF headers.
const Instance = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

// Attach the stored Bearer token to every request.
Instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("Acces_Token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Drop an invalid token when the backend rejects it with 401.
Instance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("Acces_Token");
        }
        return Promise.reject(error);
    }
);

export default Instance;
