import { Link } from "react-router-dom";
import Lang from "./Lang";
import LinkItem from "./link-item";

const Navegator = () => {
    return (
        <div className="w-full bg-[#F1F2F4] h-12 flex items-center justify-between px-4 md:px-10 lg:px-36 text-sm text-[#424242] font-sans border-b border-gray-200 relative z-[10000]">
            <div className="hidden md:flex flex-row items-center justify-center gap-8">
                <Link to="/" className="no-underline text-[#424242]">
                    <LinkItem text="Home" />
                </Link>
                <Link to="/freejobs" className="no-underline text-[#424242]">
                    <LinkItem text="Job" />
                </Link>
                <Link to="/candidats" className="no-underline text-[#424242]">
                    <LinkItem text="Candidats" />
                </Link>
                <Link to="/companys" className="no-underline text-[#424242]">
                    <LinkItem text="Companie" />
                </Link>
                <Link to="/teams" className="no-underline text-[#424242]">
                    <LinkItem text="Team" />
                </Link>
                <Link to="/dashboard" className="no-underline text-[#424242]">
                    <LinkItem text="Dashboard" />
                </Link>
                <Link to="/" className="no-underline text-[#424242]">
                    <LinkItem text="Supports" />
                </Link>
            </div>
            <div className="flex items-center ml-auto md:ml-0">
                <Lang />
            </div>
        </div>
    );
};

export default Navegator;