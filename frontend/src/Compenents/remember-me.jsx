/* eslint-disable react/prop-types */
import { useState } from "react";

const RememberMe = ({ text }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxClick = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div
      className="h-6 flex flex-row items-center justify-center gap-1 cursor-pointer"
      onClick={handleCheckboxClick}
    >
      <img
        className="w-6 h-6 relative overflow-hidden shrink-0"
        alt=""
        src={isChecked ? "/check-box.svg" : "/check-box-outline-blank.svg"}
      />
      <div className="relative font-light text-sm sm:text-base">
         {text} 
      </div>
    </div>
  );
};

export default RememberMe;