/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "./button";
import InputComponent from "./input-form-login";
import RememberMe from "./remember-me";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../redux/userAction";

const SignUpEtLogin = ({ variant, forcedPath }) => {
    const dispatch = useDispatch();
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

    const location = useLocation();
    const navigate = useNavigate();

    // استخدام forcedPath لضمان عمل أنيميشن القلب بشكل صحيح
    const currentPath = forcedPath || location.pathname;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [payload, setPayload] = useState(null);
    const [requist, setRequist] = useState(false);

    const handleNameChange = (value) => setName(value);
    const handleEmailChange = (value) => setEmail(value);
    const handlePasswordChange = (value) => setPassword(value);
    const handleConfirmPasswordChange = (value) => setConfirmPassword(value);

    useEffect(() => {
        if (isLoggedIn === true) {
            navigate("/dashboard");
        }
    }, [isLoggedIn, navigate]);

    useEffect(() => {
        if (currentPath === "/login" && requist === true) {
            dispatch(loginUser(payload));
            setRequist(false);
        } else if (currentPath === "/register" && requist === true) {
            dispatch(registerUser(payload));
            setRequist(false);
        }
    }, [requist, currentPath, dispatch, payload]);

    const handleSubmit = async () => {
        currentPath === "/login"
            ? setPayload({ email: email, password: password })
            : setPayload({
                  name: name,
                  email: email,
                  password: password,
                  password_confirmation: confirmPassword,
              });
        setRequist(true);
    };

    // --- Header Section ---
    const renderHeader = () => (
        <div className="self-stretch relative h-[114px]">
            {/* Title: Sign in / Sign up */}
            <b className="absolute top-[calc(50%-57px)] left-[calc(50%-234px)] inline-block w-[155px] h-[42.4px]">
                {currentPath === "/login" ? "Sign in" : "Sign up"}
            </b>
            
            {/* Subtitle Container */}
            <div className="absolute top-[calc(50%+6.1px)] left-[calc(50%-234px)] w-[468px] h-[50.9px] text-[16px]">
                <div className="absolute top-[calc(50%-25.45px)] left-[calc(50%-234px)] inline-block w-[468px] h-[22.6px]">
                    {currentPath === "/login"
                        ? "If you don’t have an account register"
                        : "If you already have an account, Sign in"}
                </div>
                <div className="absolute top-[calc(50%+2.85px)] left-[calc(50%-234px)] inline-block w-[468px] h-[22.6px]">
                    <span className="whitespace-pre-wrap">{`You can   `}</span>
                    <b className="text-[#f79b2d]">
                        <Link to={currentPath === "/login" ? "/register" : "/login"}>
                            <b>
                                {currentPath === "/login"
                                    ? "Register here!"
                                    : "Sign In Here!"}
                            </b>
                        </Link>
                    </b>
                </div>
            </div>
        </div>
    );

    // --- Input Fields Section ---
    const renderInputFields = () => (
        <div className="h-auto w-auto flex flex-col justify-between box-border items-start">
            {currentPath === "/login" ? (
                <>
                    <InputComponent
                        label="Enter your Email"
                        leftIconSrc={"../public/mail-outline.svg"}
                        showLeftIcon={true}
                        showRightIcon={false}
                        onValueChange={handleEmailChange}
                    />
                    <InputComponent
                        label="Enter your password"
                        leftIconSrc={"../public/vpn-key.svg"}
                        showLeftIcon={true}
                        showRightIcon={true}
                        onValueChange={handlePasswordChange}
                    />
                </>
            ) : (
                <>
                    <InputComponent
                        label="Enter your Name"
                        leftIconSrc={"../public/account-circle.svg"}
                        showLeftIcon={true}
                        showRightIcon={false}
                        onValueChange={handleNameChange}
                    />
                    <InputComponent
                        label="Enter your Email"
                        leftIconSrc={"../public/mail-outline.svg"}
                        showLeftIcon={true}
                        showRightIcon={false}
                        onValueChange={handleEmailChange}
                    />
                    <InputComponent
                        label="Enter your password"
                        leftIconSrc={"../public/vpn-key.svg"}
                        showLeftIcon={true}
                        showRightIcon={true}
                        onValueChange={handlePasswordChange}
                    />
                    <InputComponent
                        label="Confirm your password"
                        leftIconSrc={"../public/vpn-key.svg"}
                        showLeftIcon={true}
                        showRightIcon={true}
                        onValueChange={handleConfirmPasswordChange}
                    />
                </>
            )}
        </div>
    );

    // --- Social Login Section ---
    const renderSocialLoginOptions = () => (
        <div
            className="absolute w-[162.3px] h-[45.9px]"
            // استخدام ستايل هنا لأن القيم تتغير بناء على متغير variant بشكل معقد قليلاً
            style={{
                top: variant !== 12 ? "calc(50% + 255px)" : "calc(50% + 230px)",
                left: "calc(50% - 90.1px)",
            }}
        >
            <div className="absolute top-[calc(50%-22.95px)] left-[calc(50%-81.15px)] w-[162.3px] h-[45.9px] flex flex-row items-start justify-between">
                <img
                    className="w-[45.9px] h-[45.9px] relative"
                    alt="facebook"
                    src="/facebook.svg"
                />
                <img
                    className="w-[45.9px] h-[45.9px] relative overflow-hidden shrink-0"
                    alt="apple"
                    src="/apple.svg"
                />
                <img
                    className="w-[45.9px] h-[45.9px] relative overflow-hidden shrink-0"
                    alt="google"
                    src="/google.svg"
                />
            </div>
        </div>
    );

    // --- Close Button ---
    const renderCloseButton = () => (
        <button className="cursor-pointer border-none p-0 bg-transparent absolute top-[17px] right-[16px] w-[40px] h-[40px]">
            <Link to="/">
                <div className="absolute top-0 right-0 rounded-tr-xl rounded-bl-xl bg-[rgba(0,0,0,0.75)] w-[40px] h-[40px]" />
                <img
                    className="absolute top-[8.8px] right-[8.6px] w-[22.6px] h-[22.6px] object-contain"
                    alt=""
                    src="/line-3.svg"
                />
                <img
                    className="absolute top-[8.8px] right-[8.6px] w-[22.6px] h-[22.6px] object-contain"
                    alt=""
                    src="/line-4.svg"
                />
            </Link>
        </button>
    );

    // --- Remember Me & Forgot Password ---
    const renderRememberMeAndPassword = () => (
        <div className="w-[429px] flex flex-row items-start mb-[20px] justify-between max-w-full">
            <RememberMe
                text={
                    currentPath === "/login"
                        ? "Remember me"
                        : "Accept Conditions & Terms"
                }
            />
            <div className="w-[108px] relative font-light inline-block shrink-0">
                Forgot Password ?
            </div>
        </div>
    );

    // --- Variant 1: LOGIN ---
    const renderVariant1 = () => (
        <div className="w-[500px] max-w-full relative rounded-[25px] h-[600px] overflow-hidden shrink-0 bg-[url('/statesign-in@3x.png')] bg-cover bg-no-repeat bg-top">
            <div className="absolute top-0 left-[calc(50%-250px)] w-[500px] h-[600px]">
                <div className="absolute top-0 left-[calc(50%-250px)] w-[500px] flex flex-col items-center justify-start p-4 box-border gap-8">
                    {renderHeader()}
                    <div className="self-stretch flex flex-col items-center justify-start gap-4 text-xs">
                        {renderInputFields()}
                        {renderRememberMeAndPassword()}
                        <Button
                            size={"medium"}
                            type={"primary"}
                            icon={"none"}
                            disabled={false}
                            text={"Login"}
                            onClick={handleSubmit}
                        />
                    </div>
                </div>
                <div className="absolute top-[479px] left-[calc(50%-65px)] text-[16px] font-medium text-[#263238] inline-block w-[129.7px] h-[22.6px]">
                    or continue with
                </div>
                {renderSocialLoginOptions()}
            </div>
            {renderCloseButton()}
        </div>
    );

    // --- Variant 2: REGISTER ---
    const renderVariant2 = () => (
        <div className="w-[500px] max-w-full relative rounded-[25px] h-[600px] overflow-hidden shrink-0 bg-[url('/statesign-in@3x.png')] bg-cover bg-no-repeat bg-top">
            <div className="absolute top-0 left-[calc(50%-250px)] w-[500px] h-[600px]">
                <div className="absolute top-0 left-[calc(50%-250px)] w-[500px] h-[514px] flex flex-col items-center justify-start p-4 box-border gap-8">
                    {renderHeader()}
                    <div className="self-stretch h-[347px] flex flex-col items-center justify-start gap-4 text-xs">
                        <div className="h-[259px] flex flex-col items-center justify-between">
                            {renderInputFields()}
                        </div>
                        {renderRememberMeAndPassword()}
                        <Button
                            size={"medium"}
                            type={"primary"}
                            icon={"none"}
                            disabled={false}
                            text={"Register"}
                            onClick={handleSubmit}
                        />
                    </div>
                </div>
                <div className="absolute top-[529px] left-[calc(50%-65px)] text-[16px] font-medium text-[#263238] inline-block w-[129.7px] h-[22.6px]">
                    or continue with
                </div>
                {renderSocialLoginOptions()}
            </div>
            {renderCloseButton()}
        </div>
    );

    return currentPath === "/login" ? renderVariant1() : renderVariant2();
};

export default SignUpEtLogin;