import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearAuthMessages } from "../redux/authSlice";

const LoginForm = ({ onSwitch }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isLoggedIn } = useSelector((state) => state.auth);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        dispatch(clearAuthMessages());
    }, [dispatch]);

    useEffect(() => {
        if (isLoggedIn) navigate("/dashboard");
    }, [isLoggedIn, navigate]);

    const handleSubmit = () => {
        dispatch(loginUser({ email, password }));
    };

    return (
        <div className="flex flex-col items-center w-full h-full">
            {/* Header */}
            <div className="mb-6 text-center">
                <div className="mb-4 flex justify-center"><Logo /></div>
                <h2 className="text-2xl font-bold text-text mb-2">Sign in</h2>
                <div className="text-sm text-text-secondary">
                    If you don't have an account register <br/>
                    You can <b className="text-secondary cursor-pointer" onClick={onSwitch}>Register here!</b>
                </div>
            </div>

            {/* Error Message */}
            {error && <div className="text-red-500 text-sm mb-4 bg-red-50 p-2 rounded w-full text-center">{error}</div>}

            {/* Inputs */}
            <div className="w-full flex flex-col gap-4 mb-6">
                <InputComponent
                    label="Enter your Email"
                    leftIconSrc="/mail-outline.svg" // تأكد من المسار
                    showLeftIcon={true}
                    onValueChange={setEmail}
                />
                <InputComponent
                    label="Enter your password"
                    leftIconSrc="/vpn-key.svg"
                    showLeftIcon={true}
                    showRightIcon={true}
                    onValueChange={setPassword}
                />
            </div>

            {/* Actions */}
            <div className="w-full flex justify-between items-center mb-8 px-2">
                <RememberMe text="Remember me" />
                <div className="text-sm font-light cursor-pointer hover:text-primary">Forgot Password?</div>
            </div>

            <Button
                size="medium"
                type="primary"
                icon="none"
                disabled={loading}
                text={loading ? "Loading..." : "Login"}
                onClick={handleSubmit}
            />

            {/* Social Login */}
            <div className="mt-auto flex flex-col items-center gap-3 w-full">
                <span className="text-sm font-medium text-text">or continue with</span>
                <div className="flex gap-4">
                    <img src="/facebook.svg" alt="Facebook" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
                    <img src="/apple.svg" alt="Apple" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
                    <img src="/google.svg" alt="Google" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
                </div>
            </div>
        </div>
    );
};

export default LoginForm;