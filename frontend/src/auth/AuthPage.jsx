import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMouseParallax } from "../hooks/useMouseParallax";

const AuthPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const parallax = useMouseParallax(40); // سرعة حركة الخلفية

    // تحديد الوجه الظاهر بناءً على الرابط
    const [isFlipped, setIsFlipped] = useState(location.pathname === "/register");

    useEffect(() => {
        setIsFlipped(location.pathname === "/register");
    }, [location.pathname]);

    // دوال التبديل
    const toRegister = () => navigate("/register");
    const toLogin = () => navigate("/login");

    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-[#f6fbfc] flex items-center justify-center font-poppins">
            
            {/* 1. الخلفية الحية (الكرات المتحركة) */}
            

            {/* صورة الخلفية الثابتة (شفافة) */}
            <img
                className="absolute top-0 right-0 h-full w-auto object-contain opacity-40 z-0"
                alt="Background Pattern"
                src="/pose-0009@2x.png" // يمكنك تغييرها للخلفية النمطية إن وجدت
            />

            {/* 2. المحتوى الرئيسي */}
            <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 h-full">
                
                {/* الجانب الأيسر: صورة الشخص */}
                <div className="hidden md:block w-1/2 max-w-[600px] animate-fade-in">
                    <img 
                        src="/pose-0009@2x.png" 
                        alt="Character" 
                        className="w-full h-auto object-contain drop-shadow-2xl"
                    />
                </div>

                {/* الجانب الأيمن: البطاقة الزجاجية الدوارة */}
                <div className="w-full md:w-[500px] perspective-1000 h-[700px]">
                    <div 
                        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
                    >
                        {/* --- الوجه الأمامي: تسجيل الدخول --- */}
                        <div className="absolute w-full h-full backface-hidden">
                            {/* ستايل الزجاج */}
                            <div className="h-full w-full bg-white/60 backdrop-blur-xl border border-white/40 rounded-[25px] shadow-card overflow-hidden p-6 flex flex-col justify-center relative">
                                <LoginForm onSwitch={toRegister} />
                                {/* زر العودة */}
                                <img
                                    className="absolute top-4 right-4 w-6 h-6 cursor-pointer hover:opacity-70 transition"
                                    alt="Close"
                                    src="/group-210.svg"
                                    onClick={() => navigate("/")}
                                />
                            </div>
                        </div>

                        {/* --- الوجه الخلفي: التسجيل --- */}
                        <div className="absolute w-full h-full backface-hidden rotate-y-180">
                            {/* ستايل الزجاج */}
                            <div className="h-full w-full bg-white/60 backdrop-blur-xl border border-white/40 rounded-[25px] shadow-card overflow-hidden p-6 flex flex-col justify-center relative">
                                <RegisterForm onSwitch={toLogin} />
                                {/* زر العودة */}
                                <img
                                    className="absolute top-4 right-4 w-6 h-6 cursor-pointer hover:opacity-70 transition"
                                    alt="Close"
                                    src="/group-210.svg"
                                    onClick={() => navigate("/")}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default AuthPage;