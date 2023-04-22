import { useState, useRef, useEffect } from "react";
import MenuItem from "./menu-item";

const Search = ({ value, onChange, onSubmit, onSelectCity, location }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [internalSelectedOption, setInternalSelectedOption] = useState("maroc - settat");
    const [internalSearchInput, setInternalSearchInput] = useState("");
    const searchRef = useRef(null);

    // Controlled vs internal: use prop when provided, else internal state
    const searchInput = value != null ? value : internalSearchInput;
    const selectedOption = location != null ? location : internalSelectedOption;

    const handleSelect = (option) => {
        setInternalSelectedOption(option);
        setIsMenuOpen(false);
        if (onSelectCity) {
            onSelectCity(option);
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleInputChange = (event) => {
        const newValue = event.target.value;
        if (onChange) {
            onChange(newValue);
        } else {
            setInternalSearchInput(newValue);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter" && onSubmit) {
            onSubmit(searchInput);
        }
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div
            ref={searchRef}
            className={`
                relative w-full h-[50px] bg-white rounded-[5px] border border-[#e4e5e8]
                flex items-center px-6 box-border transition-shadow duration-200 z-40
                hover:shadow-[0px_0px_10px_rgba(0,0,0,0.1)]
            `}
        >
            <div
                onClick={toggleMenu}
                className="flex flex-row items-center gap-3 cursor-pointer shrink-0 select-none"
            >
                <div className="relative leading-5 font-medium whitespace-nowrap text-[#18191C]">
                    {selectedOption}
                </div>
                <img
                    className="w-4 h-4 shrink-0 overflow-hidden"
                    alt="Arrow"
                    src={isMenuOpen ? "/keyboard-arrow-up.svg" : "/keyboard-arrow-down.svg"}
                />
            </div>

            <div className="w-px h-[33px] bg-[#e4e5e8] mx-5 shrink-0"></div>

            <div className="flex flex-row items-center gap-3 flex-1 overflow-hidden text-[#9199a3]">
                <img
                    className="w-6 h-6 shrink-0 overflow-hidden"
                    alt="Search"
                    src="/search.svg"
                />
                <input
                    type="text"
                    placeholder="Job title, keyword, company"
                    value={searchInput}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    className="w-full border-none outline-none text-base text-[#474c54] placeholder-gray-400 bg-transparent h-full"
                />
            </div>

            {isMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-full max-h-[300px] overflow-y-auto bg-white border border-[#e4e5e8] rounded-[5px] shadow-[0px_16px_40px_rgba(24,25,28,0.06)] z-50">
                    <div className="p-2 flex flex-wrap gap-1">
                        {[
                            "Casablanca", "Rabat", "Marrakech", "Fes", "Tangier",
                            "Agadir", "Meknes", "Oujda", "Kenitra", "Tetouan",
                            "Safi", "Nador", "El Jadida", "Beni Mellal",
                            "Mohammedia", "Laayoune", "Dakhla", "Essaouira"
                        ].map((option, index) => (
                            <MenuItem
                                key={index}
                                text={option}
                                onSelect={handleSelect}
                                checked={selectedOption === option}
                                setChecked={(val) => {
                                    setInternalSelectedOption(val);
                                    if (onSelectCity) {
                                        onSelectCity(val);
                                    }
                                }}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Search;
