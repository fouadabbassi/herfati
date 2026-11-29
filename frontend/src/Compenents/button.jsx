/* eslint-disable react/prop-types */
const Button = ({ size = "medium", type = "primary", icon = "none", disabled = false, text, onClick }) => {
  
  const getColorClasses = () => {
    if (type === "primary") {
      return "bg-[#0a65cc] hover:bg-[#054a99] text-white border-transparent";
    }
    if (type === "secondary") {
      return "bg-[#e7f0fa] hover:bg-[#d3e3f5] text-[#0a65cc] border-transparent";
    }
    return "bg-[#cee0f5] hover:bg-[#b8d4f0] text-[#0a65cc] border-transparent";
  };

  const getSizeClasses = () => {
    if (size === "medium") {
      return "h-10 md:h-[48px] text-sm md:text-base px-4 md:px-6";
    }
    return "h-12 md:h-14 text-base md:text-lg px-6 md:px-8";
  };

  const widthClass = icon === "none" ? "w-full" : "w-auto";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${widthClass} 
        max-w-[180px]
        rounded-[5px]
        flex items-center justify-center
        font-inter font-bold 
        transition-all duration-300 ease-in-out
        border box-border
        shrink-0  // <--- هذا هو التعديل المهم جداً (يمنع انكماش الزر)
        ${getColorClasses()}
        ${getSizeClasses()}
        ${disabled 
            ? "opacity-50 cursor-not-allowed" 
            : "opacity-100 cursor-pointer active:scale-95"
        }
      `}
    >
      {icon === "left" && (
        <img
          className="w-4 h-4 md:w-6 md:h-6 shrink-0 mr-2 md:mr-3"
          alt=""
          src="/arrow-forward-ios1.svg"
        />
      )}

      <span className="text-center inline-block whitespace-nowrap">
        {text}
      </span>

      {icon === "right" && (
        <img
          className="w-4 h-4 md:w-6 md:h-6 shrink-0 ml-2 md:ml-3"
          alt=""
          src="/arrow-forward-ios1.svg"
        />
      )}
    </button>
  );
};

export default Button;