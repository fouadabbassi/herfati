import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getMyApplications, withdrawApplication } from "../redux/applicationSlice";
import PageHeader from "../Compenents/PageHeader";

const MyApplications = () => {
    const dispatch = useDispatch();
    const applications = useSelector((state) => state.application.applications);
    const loading = useSelector((state) => state.application.loading);

    useEffect(() => {
        dispatch(getMyApplications({ page: 1 }));
    }, [dispatch]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "accepted":
                return { background: "rgba(39, 194, 0, 0.15)", color: "#27c200" };
            case "rejected":
                return { background: "rgba(231, 76, 60, 0.15)", color: "#e74c3c" };
            case "pending":
                return { background: "rgba(247, 155, 45, 0.15)", color: "#f79b2d" };
            default:
                return { background: "rgba(128, 128, 128, 0.15)", color: "#767f8c" };
        }
    };

    const handleWithdraw = (applicationId) => {
        if (window.confirm("Are you sure you want to withdraw this application?")) {
            dispatch(withdrawApplication(applicationId));
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="My Applications" />

            <div className="my-12 mx-[12%] min-h-[600px]">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="text-xl text-[#0a65cc]">Loading...</div>
                    </div>
                ) : applications.length > 0 ? (
                    <div className="space-y-4">
                        {applications.map((application) => {
                            const job = application.job || {};
                            const statusStyle = getStatusColor(application.status);
                            return (
                                <div
                                    key={application.id}
                                    style={{
                                        background: "#fff",
                                        borderRadius: "8px",
                                        boxShadow: "1px 3px 12px rgba(0, 0, 0, 0.1)",
                                        padding: "24px",
                                        border: "1px solid #e4e5e8",
                                    }}
                                >
                                    <div className="flex items-start justify-between flex-wrap gap-4">
                                        <div className="flex-1 min-w-[250px]">
                                            <div className="flex items-center gap-4 mb-2 flex-wrap">
                                                <h3 className="text-xl font-semibold text-[#18191c]">
                                                    <Link to={`/freejobs/${job.id}`} className="text-[#0a65cc] no-underline hover:underline">
                                                        {job.title || "Job Application"}
                                                    </Link>
                                                </h3>
                                                <span
                                                    style={{
                                                        ...statusStyle,
                                                        padding: "4px 12px",
                                                        borderRadius: "20px",
                                                        fontSize: "13px",
                                                        fontWeight: "600",
                                                        textTransform: "uppercase",
                                                    }}
                                                >
                                                    {application.status || "Pending"}
                                                </span>
                                            </div>
                                            {job.salary && (
                                                <p className="text-[#5e6670] mb-2">
                                                    Salary: ${job.salary}
                                                </p>
                                            )}
                                            <p className="text-[#767f8c] text-sm mb-4">
                                                Applied on: {new Date(application.created_at || Date.now()).toLocaleDateString()}
                                            </p>
                                            {application.cover_letter && (
                                                <p className="text-[#5e6670] text-sm" style={{ whiteSpace: "pre-wrap" }}>
                                                    {application.cover_letter}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Link
                                                to={`/freejobs/${job.id}`}
                                                style={{
                                                    padding: "8px 24px",
                                                    background: "#0a65cc",
                                                    color: "#fff",
                                                    borderRadius: "4px",
                                                    textAlign: "center",
                                                    textDecoration: "none",
                                                    fontSize: "14px",
                                                    fontWeight: "600",
                                                }}
                                            >
                                                View Job
                                            </Link>
                                            <button
                                                onClick={() => handleWithdraw(application.id)}
                                                style={{
                                                    padding: "8px 24px",
                                                    background: "#fff",
                                                    color: "#e74c3c",
                                                    borderRadius: "4px",
                                                    border: "1px solid #e74c3c",
                                                    textAlign: "center",
                                                    cursor: "pointer",
                                                    fontSize: "14px",
                                                    fontWeight: "600",
                                                    transition: "all 0.3s",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = "#e74c3c";
                                                    e.currentTarget.style.color = "#fff";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = "#fff";
                                                    e.currentTarget.style.color = "#e74c3c";
                                                }}
                                            >
                                                Withdraw
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📝</div>
                        <h2 className="text-2xl font-semibold text-[#18191c] mb-2">No Applications Yet</h2>
                        <p className="text-[#767f8c] mb-6">
                            Start applying to jobs to track your applications here.
                        </p>
                        <Link
                            to="/freejobs"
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
                            Browse Jobs
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyApplications;
