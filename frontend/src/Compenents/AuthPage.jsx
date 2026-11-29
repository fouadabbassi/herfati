import SignUpEtLogin from "./login-register";
import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMouseParallax } from "../hooks/useMouseParallax";

const AuthPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // استخدام Refs للخلفية
    const blob1Ref = useRef(null);
    const blob2Ref = useRef(null);
    
    // استدعاء الهوك للتحريك
    useMouseParallax([blob1Ref, blob2Ref]);

    // حالة القلب
    const [isFlipped, setIsFlipped] = useState(location.pathname === "/register");

    useEffect(() => {
        setIsFlipped(location.pathname === "/register");
    }, [location.pathname]);

    return (
        <div className="w-full relative h-[700px] overflow-hidden shrink-0 text-[32px] font-poppins bg-[#f6fbfc] flex items-center justify-center lg:justify-start lg:pl-[10%]">
            
            {/* --- الخلفية --- */}
            <div className="absolute w-full h-full top-0 left-0 pointer-events-none overflow-hidden">
                
                {/* الصورة الشخصية */}
                {/* hidden lg:block: تخفي الصورة في الشاشات الصغيرة وتظهرها في الكبيرة */}
                {/* max-w-[55%]: تضمن ألا تأخذ الصورة أكثر من نصف الشاشة */}
                <img
                    className="hidden lg:block absolute bottom-0 right-0 h-[90%] w-auto max-w-[55%] object-contain z-0"
                    alt="Character"
                    src="/pose-0009@2x.png"
                />
                
                {/* الكرة 1 المتحركة (الزرقاء الكبيرة الصلبة) */}
                <div 
                    ref={blob1Ref}
                    className="absolute top-[-100px] -left-[326px] rounded-full bg-[rgba(39,119,148,0.75)] w-[654px] h-[654px] z-0 will-change-transform"
                />

                {/* الكرة 2 المتحركة (أضفت كرة برتقالية صلبة في الأسفل للتوازن مع الـ Hook) */}
                <div 
                    ref={blob2Ref}
                    className="absolute bottom-[-100px] -right-[100px] rounded-full bg-[rgba(247,155,45,0.75)] w-[400px] h-[400px] z-0 opacity-20 will-change-transform"
                />
            </div>

            {/* --- حاوية البطاقات القابلة للقلب --- */}
            {/* لم نعد نستخدم calc للموقع، بل نعتمد على Flexbox في الحاوية الأب */}
            <div 
                className="relative w-[500px] h-[600px] z-10"
                style={{
                    perspective: "1000px" // ضروري للثلاثي الأبعاد
                }}
            >
                <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                    
                    {/* الوجه الأمامي: Login */}
                    <div className="absolute w-full h-full backface-hidden">
                        <div className="relative w-full h-full">
                            <SignUpEtLogin forcedPath="/login" />
                            <img
                                className="absolute top-[17px] right-[16px] w-10 h-10 cursor-pointer z-50 hover:opacity-75 transition-opacity"
                                alt="Close"
                                src="/group-210.svg"
                                onClick={() => navigate("/")} 
                            />
                        </div>
                    </div>

                    {/* الوجه الخلفي: Register */}
                    <div className="absolute w-full h-full backface-hidden rotate-y-180">
                         <div className="relative w-full h-full">
                            <SignUpEtLogin forcedPath="/register" />
                            <img
                                className="absolute top-[17px] right-[16px] w-10 h-10 cursor-pointer z-50 hover:opacity-75 transition-opacity"
                                alt="Close"
                                src="/group-210.svg"
                                onClick={() => navigate("/")} 
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AuthPage;