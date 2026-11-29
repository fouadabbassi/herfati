import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CardJob from "../Components/cards/card-job";

const SavedJobs = () => {
    const [savedJobs, setSavedJobs] = useState([]);
    const allJobs = useSelector((state) => state.freeJob.jobs || []);

    useEffect(() => {
        // Get saved jobs from localStorage or API
        const saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
        if (saved.length > 0 && allJobs.length > 0) {
            const jobs = allJobs.filter((job) => saved.includes(job.id));
            setSavedJobs(jobs);
        }
    }, [allJobs]);

    const handleRemove = (jobId) => {
        const saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
        const updated = saved.filter((id) => id !== jobId);
        localStorage.setItem("savedJobs", JSON.stringify(updated));
        setSavedJobs(savedJobs.filter((job) => job.id !== jobId));
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-text-secondary font-sans">
            <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                <div className="leading-7 font-medium">Saved Jobs</div>
                <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                    <div className="leading-5">Home</div>
                    <div className="leading-5">/</div>
                    <div className="leading-5 text-text">Saved Jobs</div>
                </div>
            </div>

            <div className="my-12 mx-[12%] min-h-[600px]">
                {savedJobs.length > 0 ? (
                    <div className="flex flex-row flex-wrap items-center content-between justify-between gap-4">
                        {savedJobs.map((job) => (
                            <div key={job.id} className="relative">
                                <CardJob jobObjet={job} />
                                <button
                                    onClick={() => handleRemove(job.id)}
                                    className="absolute top-4 right-4 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors z-10"
                                    title="Remove from saved"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📋</div>
                        <h2 className="text-2xl font-semibold text-text mb-2">No Saved Jobs</h2>
                        <p className="text-text-muted mb-6">
                            Start saving jobs you're interested in to view them here.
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

export default SavedJobs;

