import Instance from "../axiosConfig";

export const authService = {
    // ----------------------------------------------------
    // 1. Authentication (الدخول والتسجيل)
    // ----------------------------------------------------
    
    // تسجيل الدخول
    login: async (credentials) => {
        await Instance.get('/sanctum/csrf-cookie');
        const response = await Instance.post("/login", credentials);
        return response.data;
    },

    // تسجيل حساب جديد
    register: async (userData) => {
        const response = await Instance.post("/register", userData);
        return response.data;
    },

    // تسجيل الخروج
    logout: async () => {
        const response = await Instance.post("/logout");
        return response.data;
    },

    // ----------------------------------------------------
    // 2. Password Management (إدارة كلمات المرور)
    // ----------------------------------------------------

    // تغيير كلمة المرور (للمستخدم المسجل)
    changePassword: async (passwordData) => {
        const response = await Instance.post("/users/change-password", passwordData);
        return response.data;
    },

    // طلب رابط استعادة كلمة المرور (نسيت كلمة السر)
    forgotPassword: async (email) => {
        const response = await Instance.post("/forgot-password", { email });
        return response.data;
    },

    // إعادة تعيين كلمة السر الجديدة (Reset)
    resetPassword: async (resetData) => {
        const response = await Instance.post("/reset-password", resetData);
        return response.data;
    },

    // ----------------------------------------------------
    // 3. Profile Management (إدارة البروفايل الشخصي)
    // ----------------------------------------------------

    // جلب بيانات المستخدم الحالي
    getProfile: async () => {
        const response = await Instance.get("/user");
        return response.data;
    },

    // تحديث البروفايل (صور، ملفات، بيانات نصية)
    updateProfile: async (formData) => {
        // نستخدم POST لضمان رفع الملفات بشكل صحيح
        const response = await Instance.post("/users/update-profile", formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        return response.data;
    },

    // ----------------------------------------------------
    // 4. Public User Browsing (تصفح المستخدمين الآخرين)
    // ----------------------------------------------------

    // جلب قائمة المرشحين/المستخدمين (مع Pagination)
    getAllUsers: async (page = 1) => {
        const response = await Instance.get(`/users?page=${page}`);
        return response.data;
    },

    // جلب تفاصيل مستخدم محدد (لصفحة EmployeurShow)
    getUserById: async (id) => {
        const response = await Instance.get(`/users/${id}`);
        return response.data;
    },

    // ----------------------------------------------------
    // 5. Dashboard Stats (إحصائيات لوحة التحكم)
    // ----------------------------------------------------
    getDashboardStats: async () => {
        const response = await Instance.get("/dashboard/stats");
        return response.data;
    },
};