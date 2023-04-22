import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Lang from "./Lang";
import LinkItem from "./link-item";

const NAV_LINKS = [
    { to: "/", text: "Home" },
    { to: "/freejobs", text: "Job" },
    { to: "/candidats", text: "Candidats" },
    { to: "/companys", text: "Companie" },
    { to: "/teams", text: "Team" },
    { to: "/dashboard", text: "Dashboard" },
    { to: "/", text: "Supports" },
];

const Navegator = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    // إغلاق القائمة عند الضغط خارجها (نسق موجود في باقي المكونات)
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="w-full bg-[#F1F2F4] h-12 flex items-center justify-between px-4 md:px-10 lg:px-36 text-sm text-[#424242] font-sans border-b border-gray-200 relative z-[10000]">
            <div className="hidden md:flex flex-row items-center justify-center gap-8">
                {NAV_LINKS.map((link, index) => (
                    <Link
                        key={index}
                        to={link.to}
                        className="no-underline text-[#424242]"
                    >
                        <LinkItem text={link.text} />
                    </Link>
                ))}
            </div>

            {/* زر القائمة للهاتف (hamburger) */}
            <div className="flex md:hidden items-center" ref={menuRef}>
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Menu"
                    className="flex flex-col items-center justify-center gap-1.5 w-10 h-10 rounded cursor-pointer hover:bg-[#e4e5e8] transition-colors duration-200"
                >
                    <span className="block w-6 h-0.5 bg-[#424242] rounded"></span>
                    <span className="block w-6 h-0.5 bg-[#424242] rounded"></span>
                    <span className="block w-6 h-0.5 bg-[#424242] rounded"></span>
                </button>

                {/* القائمة المنسدلة للهاتف */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-t border-[#e4e5e8] shadow-[0px_16px_40px_rgba(24,25,28,0.08)] flex flex-col py-2 z-[10001] md:hidden">
                        {NAV_LINKS.map((link, index) => (
                            <Link
                                key={index}
                                to={link.to}
                                onClick={() => setIsMenuOpen(false)}
                                className="no-underline text-[#424242] px-6 py-3 hover:bg-[#f1f2f4] hover:text-[#037dc2] transition-colors duration-200"
                            >
                                {link.text}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex items-center ml-auto md:ml-0">
                <Lang />
            </div>
        </div>
    );
};

export default Navegator;
