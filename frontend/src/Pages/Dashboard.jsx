/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardStats } from "../redux/authSlice";
import { Link } from "react-router-dom";
import PageHeader from "../Compenents/PageHeader";

const Dashboard = () => {
    const dispatch = useDispatch();
    const stats = useSelector((state) => state.auth.dashboardStats);
    const loading = useSelector((state) => state.auth.loading);
    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        dispatch(getDashboardStats());
    }, [dispatch]);

    const statItems = [
        {
            key: "jobs_count",
            label: "My Jobs",
            icon: "💼",
            link: "/freejobs",
            color: "#0a65cc",
        },
        {
            key: "companies_count",
            label: "Companies",
            icon: "🏢",
            link: "/companys",
            color: "#27c200",
        },
        {
            key: "groups_count",
            label: "Groups",
            icon: "👥",
            link: "/teams",
            color: "#0275b1",
        },
        {
            key: "applications_count",
            label: "My Applications",
            icon: "📝",
            link: "/my-applications",
            color: "#f79b2d",
        },
        {
            key: "received_applications",
            label: "Received Applications",
            icon: "📥",
            link: "/my-applications",
            color: "#e74c3c",
        },
        {
            key: "saved_jobs_count",
            label: "Saved Jobs",
            icon: "🔖",
            link: "/saved-jobs",
            color: "#8e44ad",
        },
    ];

    return (
        <div
            style={{
                width: "100%",
                backgroundColor: "#f6fbfc",
                minHeight: "100vh",
                overflow: "hidden",
                textAlign: "left",
                fontSize: "18px",
                color: "#5e6670",
                fontFamily: "Inter, sans-serif",
            }}
        >
            <PageHeader title="Dashboard" />

            <div style={{ margin: "48px 12%", minHeight: "400px" }}>
                {/* ترحيب بالمستخدم */}
                <div
                    style={{
                        background: "#fff",
                        borderRadius: "12px",
                        padding: "24px 32px",
                        marginBottom: "32px",
                        boxShadow: "1px 3px 12px rgba(0, 0, 0, 0.1)",
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "16px",
                    }}
                >
                    {user?.profile_image ? (
                        <img
                            src={user.profile_image}
                            alt={user.name}
                            style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover" }}
                        />
                    ) : (
                        <div
                            style={{
                                width: "64px",
                                height: "64px",
                                borderRadius: "50%",
                                background: "rgba(3, 125, 194, 0.1)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "28px",
                                fontWeight: "600",
                                color: "#0a65cc",
                            }}
                        >
                            {user?.name?.[0]?.toUpperCase() || "U"}
                        </div>
                    )}
                    <div>
                        <div style={{ fontSize: "24px", fontWeight: "600", color: "#18191c" }}>
                            Welcome back, {user?.name || "User"}!
                        </div>
                        <div style={{ fontSize: "14px", color: "#767f8c" }}>
                            Here's an overview of your activity.
                        </div>
                    </div>
                </div>

                {/* شبكة الإحصائيات */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-xl text-[#0a65cc]">Loading...</div>
                    </div>
                ) : (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                            gap: "24px",
                        }}
                    >
                        {statItems.map((item) => {
                            const value = stats ? stats[item.key] : 0;
                            return (
                                <Link
                                    key={item.key}
                                    to={item.link}
                                    style={{ textDecoration: "none", color: "inherit" }}
                                >
                                    <div
                                        style={{
                                            background: "#fff",
                                            borderRadius: "12px",
                                            padding: "24px",
                                            boxShadow: "1px 3px 12px rgba(0, 0, 0, 0.1)",
                                            display: "flex",
                                            flexDirection: "row",
                                            alignItems: "center",
                                            gap: "20px",
                                            cursor: "pointer",
                                            transition: "all 0.3s",
                                            border: "1px solid #e4e5e8",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.boxShadow = "1px 5px 18px rgba(0, 0, 0, 0.2)";
                                            e.currentTarget.style.transform = "translateY(-2px)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.boxShadow = "1px 3px 12px rgba(0, 0, 0, 0.1)";
                                            e.currentTarget.style.transform = "translateY(0)";
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: "56px",
                                                height: "56px",
                                                borderRadius: "12px",
                                                background: `${item.color}1A`,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "28px",
                                            }}
                                        >
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: "32px", fontWeight: "700", color: "#18191c", lineHeight: "1.1" }}>
                                                {value ?? 0}
                                            </div>
                                            <div style={{ fontSize: "14px", color: "#767f8c" }}>
                                                {item.label}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                {/* أزرار إجراءات سريعة */}
                <div style={{ marginTop: "40px", display: "flex", flexDirection: "row", gap: "16px", flexWrap: "wrap" }}>
                    <Link
                        to="/post-job"
                        style={{
                            padding: "12px 32px",
                            background: "#0a65cc",
                            color: "#fff",
                            borderRadius: "4px",
                            textDecoration: "none",
                            fontSize: "16px",
                            fontWeight: "600",
                        }}
                    >
                        + Post a Job
                    </Link>
                    <Link
                        to="/profile"
                        style={{
                            padding: "12px 32px",
                            background: "#fff",
                            color: "#0a65cc",
                            borderRadius: "4px",
                            textDecoration: "none",
                            fontSize: "16px",
                            fontWeight: "600",
                            border: "1px solid #cee0f5",
                        }}
                    >
                        Edit Profile
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
