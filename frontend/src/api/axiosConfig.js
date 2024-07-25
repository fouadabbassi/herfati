import axios from 'axios';

// دالة مساعدة لقراءة الكوكيز من المتصفح
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

const BACKEND_URL = 'http://127.0.0.1:8000';

const Instance = axios.create({
    baseURL: `${BACKEND_URL}/api`,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-Requested-With": "XMLHttpRequest",
    },
});

Instance.interceptors.request.use((config) => {
    // 1. إضافة توكن Bearer (إذا وجد)
    const token = localStorage.getItem('Acces_Token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // 2. الحل الجذري لمشكلة 419: قراءة XSRF-TOKEN يدوياً ووضعه في الهيدر
    const xsrfToken = getCookie('XSRF-TOKEN');
    if (xsrfToken) {
        // فك التشفير ضروري لأن الكوكي قد يكون encoded
        config.headers['X-XSRF-TOKEN'] = decodeURIComponent(xsrfToken);
    }

    return config;
});

Instance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('Acces_Token');
        }
        return Promise.reject(error);
    }
);

export default Instance;