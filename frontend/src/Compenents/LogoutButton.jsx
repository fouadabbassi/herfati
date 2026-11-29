import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/userAction"; 
import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = async () => {
        try {
             dispatch(logoutUser());
            navigate("/");
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="
                bg-[#f44336] hover:bg-[#d32f2f] text-white 
                px-6 py-3 rounded-[5px] 
                font-inter text-base font-medium
                border-none cursor-pointer transition-colors duration-200
                w-auto h-[40px]
                flex items-center justify-center
            "
        >
            Déconnexion
        </button>
    );
};

export default LogoutButton;