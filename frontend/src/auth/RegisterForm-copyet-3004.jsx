import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, clearAuthMessages } from "../../redux/authSlice";

const RegisterForm = ({ onSwitch }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isLoggedIn } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: ""
    });

    useEffect(() => {
        dispatch(clearAuthMessages());
    }, [dispatch]);

    useEffect(() => {
        if (isLoggedIn) navigate("/dashboard");
    }, [isLoggedIn, navigate]);

    const handleChange = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => {
        dispatch(registerUser(formData));
    };

    return (
        <div className="flex flex-col items-center w-full h-full overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="mb-4 text-center mt-2">
                <div className="mb-2 flex justify-center"><Logo /></div>
                <h2 className="text-2xl font-bold text-text mb-1">Sign up</h2>
                <div className="text-sm text-text-secondary">
                    If you already have an account <br/>
                    You can <b className="text-secondary cursor-pointer" onClick={onSwitch}>Sign In Here!</b>
                </div>
            </div>

            {error && <div className="text-red-500 text-sm mb-4 bg-red-50 p-2 rounded w-full text-center">{typeof error === 'string' ? error : "Registration failed"}</div>}

            {/* Inputs - Compact for Register */}
            <div className="w-full flex flex-col gap-2 mb-4">
                <InputComponent
                    label="Enter your Name"
                    leftIconSrc="/account-circle.svg"
                    showLeftIcon={true}
                    onValueChange={(val) => handleChange("name", val)}
                />
                <InputComponent
                    label="Enter your Email"
                    leftIconSrc="/mail-outline.svg"
                    showLeftIcon={true}
                    onValueChange={(val) => handleChange("email", val)}
                />
                <InputComponent
                    label="Password"
                    leftIconSrc="/vpn-key.svg"
                    showLeftIcon={true}
                    showRightIcon={true}
                    onValueChange={(val) => handleChange("password", val)}
                />
                <InputComponent
                    label="Confirm Password"
                    leftIconSrc="/vpn-key.svg"
                    showLeftIcon={true}
                    showRightIcon={true}
                    onValueChange={(val) => handleChange("password_confirmation", val)}
                />
            </div>

            <div className="w-full mb-4 px-2">
                <RememberMe text="Accept Conditions & Terms" />
            </div>

            <Button
                size="medium"
                type="primary"
                icon="none"
                disabled={loading}
                text={loading ? "Creating..." : "Register"}
                onClick={handleSubmit}
            />

            <div className="mt-4 flex flex-col items-center gap-2 w-full pb-2">
                <span className="text-sm font-medium text-text">or continue with</span>
                <div className="flex gap-4">
                    <img src="/facebook.svg" alt="FB" className="w-8 h-8 cursor-pointer" />
                    <img src="/apple.svg" alt="Apple" className="w-8 h-8 cursor-pointer" />
                    <img src="/google.svg" alt="Google" className="w-8 h-8 cursor-pointer" />
                </div>
            </div>
        </div>
    );
};

export default RegisterForm;