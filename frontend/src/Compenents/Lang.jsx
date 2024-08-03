import { useEffect, useRef, useState } from "react";
import MenuItem from "./menu-item";

const Lang = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState("English");

    const handleSelect = (option) => {
        setSelectedOption(option);
        setIsMenuOpen(false);
    };

    const langRef = useRef(null);
    useEffect(() => {
    function handleClickOutside(event) {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

    return (<div ref={langRef}><div
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`
                relative flex flex-row items-center justify-center gap-2 py-2 px-1 w-fit cursor-pointer select-none transition-colors duration-200
                bg-[#f1f2f4]
                text-[#424242]/75 hover:text-[#037dc2] hover:shadow-sm
            `}
        >
            <img
                className="w-6 h-6 shrink-0 overflow-hidden"
                alt="Language"
                src="/language.svg"
            />
            <div className="flex flex-row items-center justify-between relative gap-1">
                <div className="font-medium tracking-[0.5px] leading-6">
                    {selectedOption}
                </div>
                <img
                    className="w-6 h-6 shrink-0 overflow-hidden"
                    alt="Arrow"
                    src={isMenuOpen ? "/keyboard-arrow-up.svg" : "/expand-more.svg"}
                />
            </div>
            {isMenuOpen && (
                <div className="absolute top-full mt-2 right-0 bg-white border border-[#e4e5e8] rounded-[5px] shadow-[0px_16px_40px_rgba(24,25,28,0.06)] flex flex-col p-2 z-50 min-w-[150px]">
                    {[
                        "Arabic",
                        "Francais",
                        "English",
                        "Spanish",
                        "Tamazigh",
                    ].map((option, index) => (
                        <MenuItem
                            key={index}
                            text={option}
                            onSelect={handleSelect}
                            checked={selectedOption === option}
                            setChecked={setSelectedOption} 
                        />
                    ))}
                </div>
            )}
        </div></ div>
        
    );
};

export default Lang;