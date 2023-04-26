import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../redux/authSlice";
import PageHeader from "../Compenents/PageHeader";

// Icons are existing public SVG assets; keys stay aligned with the backend contract.
const statItems = [
    {
        key: "jobs_count",
        label: "My Jobs",
        icon: "/briefcaseduotone-1.svg",
        link: "/freejobs",
        tileClass: "bg-[#E7F0FA]",
    },
    {
        key: "companies_count",
        label: "Companies",
        icon: "/buildingsduotone-1.svg",
        link: "/companys",
        tileClass: "bg-[#0275B1]",
    },
    {
        key: "groups_count",
        label: "Groups",
        icon: "/usersduotone-1.svg",
        link: "/teams",
        tileClass: "bg-[#E7F0FA]",
    },
    {
        key: "applications_count",
        label: "My Applications",
        icon: "/check.svg",
        link: "/my-applications",
        tileClass: "bg-[#E7F0FA]",
        active: true,
    },
    {
        key: "received_applications",
        label: "Received Applications",
        icon: "/bellringing.svg",
        link: "/my-applications",
        tileClass: "bg-[#F1F2F4]",
    },
    {
        key: "saved_jobs_count",
        label: "Saved Jobs",
        icon: "/bookmark-border.svg",
        link: "/saved-jobs",
        tileClass: "bg-[#E7F0FA]",
    },
];

const Dashboard = () => {
    const dispatch = useDispatch();
    const stats = useSelector((state) => state.auth.dashboardStats);
    const loading = useSelector((state) => state.auth.loading);
    const error = useSelector((state) => state.auth.error);
    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        dispatch(getDashboardStats());
    }, [dispatch]);

    return (
        <div className="min-h-screen w-full bg-[#F1F2F4] text-left text-[#18191C]">
            <PageHeader title="Dashboard" />

            <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8">
                <section
                    aria-label="Welcome"
                    className="mb-8 flex flex-row items-center gap-4 rounded-[8px] border border-[#E4E5E8] bg-white p-6 md:p-8"
                >
                    {user?.profile_image ? (
                        <img
                            src={user.profile_image}
                            alt={user.name || "User"}
                            className="h-16 w-16 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E7F0FA] text-[28px] font-semibold text-[#0A65CC]">
                            {user?.name?.[0]?.toUpperCase() || "U"}
                        </div>
                    )}
                    <div>
                        <div className="text-2xl font-semibold text-[#18191C]">
                            Welcome back, {user?.name || "User"}!
                        </div>
                        <div className="text-sm text-[#767F8C]">
                            Here&#39;s an overview of your activity.
                        </div>
                    </div>
                </section>

                {error && (
                    <div
                        role="alert"
                        className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[#E4E5E8] bg-white p-5 text-sm text-[#18191C]"
                    >
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={() => dispatch(getDashboardStats())}
                            className="rounded-[4px] bg-[#0A65CC] px-4 py-2 font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0275B1]"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {loading ? (
                    <div role="status" className="flex items-center justify-center py-20 text-xl text-[#0A65CC]">
                        Loading...
                    </div>
                ) : (
                    <section aria-label="Dashboard statistics" className="min-h-[400px]">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(3,368px)]">
                            {statItems.map((item) => (
                                <Link
                                    key={item.key}
                                    to={item.link}
                                    aria-label={`${item.label}: ${stats?.[item.key] ?? 0}`}
                                    className={`block rounded-[8px] border bg-white transition-shadow duration-300 hover:shadow-[1px_5px_18px_rgba(24,25,28,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A65CC] ${
                                        item.active ? "border-[#F79B2D]" : "border-[#E4E5E8]"
                                    }`}
                                >
                                    <div className="flex h-[180px] w-full flex-col justify-between p-5 xl:w-[368px]">
                                        <span
                                            className={`flex h-14 w-14 items-center justify-center rounded-[8px] ${item.tileClass}`}
                                        >
                                            <img src={item.icon} alt="" aria-hidden="true" className="h-10 w-10" />
                                        </span>
                                        <div>
                                            <div className="text-[32px] font-bold leading-[1.1] text-[#18191C]">
                                                {stats?.[item.key] ?? 0}
                                            </div>
                                            <div className="mt-1 text-sm text-[#767F8C]">{item.label}</div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                <div className="mt-10 flex flex-row flex-wrap gap-4">
                    <Link
                        to="/post-job"
                        className="rounded-[4px] bg-[#0A65CC] px-8 py-3 text-base font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0275B1]"
                    >
                        + Post a Job
                    </Link>
                    <Link
                        to="/profile"
                        className="rounded-[4px] border border-[#CEE0F5] bg-white px-8 py-3 text-base font-semibold text-[#0A65CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0275B1]"
                    >
                        Edit Profile
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
