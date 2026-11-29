/* eslint-disable react/prop-types */
import { useState } from "react";
import Visibility from "./visibility";

const InputComponent = ({
    label = "Name",
    leftIconSrc,
    showLeftIcon = false,
    showRightIcon = false,
    onValueChange,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isVisible, setIsVisible] = useState(showRightIcon);
    const [inputValue, setInputValue] = useState("");

    const handleVisibilityChange = (visibility) => {
        setIsVisible(visibility);
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        onValueChange(value);
    };

    return (
        // الحاوية الأساسية: عرض ثابت 439px كما في الكود
        <div className="relative flex items-center w-[439px]">
            {showLeftIcon && (
                <img
                    src={leftIconSrc}
                    alt="left icon"
                    className="w-[24px] h-[24px] mr-[10px]"
                />
            )}
            
            <div className="relative">
                <input
                    required
                    type={!isVisible ? "text" : "password"}
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e) => setIsFocused(e.target.value !== "")}
                    // هنا التعديل الجوهري:
                    // border-0: تلغي الحواف
                    // border-b: تعيد الخط السفلي فقط
                    // border-[#515151]: لون الخط السفلي
                    className="block w-[371px] text-[16px] pt-0 pr-[10px] pb-[10px] pl-[5px] my-[20px] border-0 border-b border-[#515151] bg-transparent outline-none focus:outline-none"
                />

                {/* الـ Span الشفاف (كما هو في الكود الأصلي) */}
                <span 
                    className="absolute h-[60%] w-[371px] top-[25%] left-0 pointer-events-none opacity-0 bg-[#5264AE] transition-opacity duration-300 ease-out"
                ></span>

                {/* الـ Bar Container */}
                <span className="block w-[371px]">
                    {/* النصف الأيسر: عرض 0 كما في الكود */}
                    <span
                        className="absolute h-[2px] w-0 bottom-[1px] bg-[#5264AE] transition-all duration-200 ease-linear left-1/2"
                    ></span>
                    
                    {/* النصف الأيمن: عرض 0 كما في الكود */}
                    <span
                        className="absolute h-[2px] w-0 bottom-[1px] bg-[#5264AE] transition-all duration-200 ease-linear right-1/2"
                    ></span>
                </span>

                {/* الليبل المتحرك */}
                <label
                    className={`absolute pointer-events-none left-[5px] text-[#111111] transition-all duration-200 ease-linear ${
                        isFocused 
                            ? "text-[14px] -top-[6px]" 
                            : "text-[18px] top-[10px]"
                    }`}
                >
                    {label}
                </label>
            </div>

            {showRightIcon && (
                <Visibility onVisibilityChange={handleVisibilityChange} />
            )}
        </div>
    );
};

export default InputComponent;