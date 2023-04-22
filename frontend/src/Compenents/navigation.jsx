import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getUnreadCount } from "../redux/notificationSlice";
import BellRinging from "./BellRinging";
import Button from "./button";
import Logo from "./logo";
import Navegator from "./navigator";
import Search from "./searsh";
import LogoutButton from "./LogoutButton";

const Navigation = ({ type }) => {
    const isAuthenticated = useSelector((state) => state.auth.isLoggedIn);
    const unreadCount = useSelector((state) => state.notification.unreadCount);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(getUnreadCount());
        }
    }, [dispatch, isAuthenticated]);
    const containerClasses = "w-full mx-auto flex flex-row items-center justify-between px-4 lg:px-24 py-6 box-border gap-4";
    let variantContent;
    switch (type) {
        case 1:
            variantContent = (
                <div className="bg-white flex flex-col items-center justify-center w-full shadow-sm">
                    <Navegator />
                    <div className={`${containerClasses} z-[999] text-[#18191c]`}>
                        <div className="shrink-0">
                            <Logo />
                        </div>

                        <div className="hidden md:flex flex-1 justify-center px-8 max-w-[800px]">
                            <Search />
                        </div>
                        <div className="shrink-0">
                            {!isAuthenticated ? (
                                <div className="flex flex-row items-center justify-center gap-3 text-base text-[#0a65cc]">
                                    <Link to="/register" className="no-underline">
                                        <Button
                                            size="medium"
                                            type="secondary"
                                            icon="right"
                                            disabled={false}
                                            text="Register"
                                        />
                                    </Link>
                                    <Link to="/login" className="no-underline">
                                        <Button
                                            size="medium"
                                            type="primary"
                                            icon="right"
                                            disabled={false}
                                            text="Login"
                                        />
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <LogoutButton />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            );
            break;

        case 2:
            variantContent = (
                <div className="bg-white flex flex-col items-center justify-center w-full shadow-sm">
                    <Navegator />
                    <div className={`${containerClasses} z-[999] text-[#18191c]`}>
                        <div className="shrink-0">
                            <Logo />
                        </div>

                        <div className="hidden md:flex flex-1 justify-center px-8 max-w-[800px]">
                            <Search />
                        </div>

                        <div className="shrink-0">
                            {!isAuthenticated ? (
                                <div className="flex flex-row items-center justify-center gap-6 text-[#0a65cc]">
                                    <div className="flex flex-row items-center justify-center gap-3 text-base text-[#0a65cc]">
                                    <Link to="/register" className="no-underline">
                                        <Button
                                            size="medium"
                                            type="secondary"
                                            icon="right"
                                            disabled={false}
                                            text="Register"
                                        />
                                    </Link>
                                    <Link to="/login" className="no-underline">
                                        <Button
                                            size="medium"
                                            type="primary"
                                            icon="right"
                                            disabled={false}
                                            text="Login"
                                        />
                                    </Link>
                                </div>
                                </div>
                            ) : (
                                <div className="flex flex-row items-center justify-center gap-6 text-[#0a65cc]">
                                    <div className="w-auto h-[40px] border border-[#cee0f5] rounded px-6 py-3 font-semibold text-sm capitalize">
                                        Post A Job
                                    </div>
                                    <BellRinging unread={unreadCount} onClick={() => navigate("/notifications")} />
                                    <img
                                        className="w-12 h-12 rounded-full object-cover border border-gray-200"
                                        alt="User"
                                        src="/ellipse-18@2x.png"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            );
            break;

        case 3:
            variantContent = (
                <div className="bg-white/0 flex flex-col items-center justify-center w-full">
                    <Navegator />
                    <div className={`${containerClasses} z-[999] text-white font-roboto`}>
                        <div className="flex items-center justify-center">
                            <Logo />
                        </div>

                        <div className="flex-1"></div>

                        <div className="flex flex-row items-center justify-center gap-6">
                            <BellRinging unread={unreadCount} onClick={() => navigate("/notifications")} />
                            <img
                                className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                                alt="User"
                                src="/ellipse-18@2x.png"
                            />
                        </div>
                    </div>
                </div>
            );
            break;

        case 4:
            variantContent = (
                <div className="bg-[#f1f2f4] h-[90px] flex flex-col items-center justify-center w-full z-[999]">
                    <div className="w-full max-w-[1440px] mx-auto flex flex-row items-center justify-start px-4 lg:px-24 py-2">
                        <Logo />
                    </div>
                </div>
            );
            break;

        default:
            variantContent = <div>Invalid type provided.</div>;
            break;
    }

    return <>{variantContent}</>;
};

export default Navigation;