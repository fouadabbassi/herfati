import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getSavedJobs, unsaveJob } from "../redux/savedJobSlice";
import CardJob from "../Compenents/card-job";
import PageHeader from "../Compenents/PageHeader";

const SavedJobs = () => {
    const dispatch = useDispatch();
    const savedJobs = useSelector((state) => state.savedJob.savedJobs);
    const loading = useSelector((state) => state.savedJob.loading);

    useEffect(() => {
        dispatch(getSavedJobs());
    }, [dispatch]);

    const handleUnsave = (savedJob) => {
        const job = savedJob.job || savedJob;
        dispatch(unsaveJob({ savedJobId: savedJob.id, jobId: job.id }));
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="Saved Jobs" />

            <div className="my-12 mx-[12%] min-h-[600px]">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="text-xl text-[#0a65cc]">Loading...</div>
                    </div>
                ) : savedJobs.length > 0 ? (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: "wrap",
                            gap: "16px",
                            justifyContent: "space-between",
                        }}
                    >
                        {savedJobs.map((savedJob) => {
                            const job = savedJob.job || savedJob;
                            return (
                                <div key={savedJob.id} style={{ position: "relative" }}>
                                    <CardJob jobObjet={job} />
                                    <button
                                        onClick={() => handleUnsave(savedJob)}
                                        style={{
                                            position: "absolute",
                                            top: "12px",
                                            right: "12px",
                                            width: "32px",
                                            height: "32px",
                                            borderRadius: "50%",
                                            background: "#e74c3c",
                                            color: "#fff",
                                            border: "none",
                                            fontSize: "18px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                            zIndex: 10,
                                            transition: "all 0.3s",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.background = "#c0392b")}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = "#e74c3c")}
                                        title="Remove from saved"
                                    >
                                        ×
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📋</div>
                        <h2 className="text-2xl font-semibold text-[#18191c] mb-2">No Saved Jobs</h2>
                        <p className="text-[#767f8c] mb-6">
                            Start saving jobs you're interested in to view them here.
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

export default SavedJobs;
