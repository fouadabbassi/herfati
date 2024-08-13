import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const user = useSelector((state) => state.auth.user);

    useEffect(() => {
        // Get applications from localStorage or API
        const saved = JSON.parse(localStorage.getItem(`applications_${user?.id}`) || "[]");
        setApplications(saved);
    }, [user]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "accepted":
                return "bg-green-100 text-green-800";
            case "rejected":
                return "bg-red-100 text-red-800";
            case "pending":
                return "bg-yellow-100 text-yellow-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-text-secondary font-sans">
            <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                <div className="leading-7 font-medium">My Applications</div>
                <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                    <div className="leading-5">Home</div>
                    <div className="leading-5">/</div>
                    <div className="leading-5 text-text">My Applications</div>
                </div>
            </div>

            <div className="my-12 mx-[12%] min-h-[600px]">
                {applications.length > 0 ? (
                    <div className="space-y-4">
                        {applications.map((application) => (
                            <div
                                key={application.id}
                                className="bg-white rounded-lg shadow-md p-6 border border-border hover:shadow-lg transition-shadow"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <h3 className="text-xl font-semibold text-text">
                                                {application.jobTitle || "Job Application"}
                                            </h3>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                                    application.status
                                                )}`}
                                            >
                                                {application.status || "Pending"}
                                            </span>
                                        </div>
                                        <p className="text-text-secondary mb-2">
                                            {application.companyName || "Company Name"}
                                        </p>
                                        <p className="text-text-muted text-sm mb-4">
                                            Applied on: {new Date(application.appliedDate || Date.now()).toLocaleDateString()}
                                        </p>
                                        {application.notes && (
                                            <p className="text-text-secondary text-sm">{application.notes}</p>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Link
                                            to={`/freejobs/${application.jobId}`}
                                            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-center"
                                        >
                                            View Job
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📝</div>
                        <h2 className="text-2xl font-semibold text-text mb-2">No Applications Yet</h2>
                        <p className="text-text-muted mb-6">
                            Start applying to jobs to track your applications here.
                        </p>
                        <Link
                            to="/freejobs"
                            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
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

