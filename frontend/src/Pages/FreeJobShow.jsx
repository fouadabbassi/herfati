/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getJobById, getRelatedJobs } from "../redux/freeJobSlice";
import { applyToJob, checkApplicationForJob } from "../redux/applicationSlice";
import { checkIfSaved, saveJob, unsaveJob, getSavedJobs } from "../redux/savedJobSlice";
import { getAverageRating } from "../redux/ratingSlice";
import CardJob from "../Compenents/card-job";
import PageHeader from "../Compenents/PageHeader";

const FreeJobShow = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const job = useSelector((state) => state.freeJob.currentJob);
    const loading = useSelector((state) => state.freeJob.detailsLoading);
    const relatedJobs = useSelector((state) => state.freeJob.relatedJobs);
    const relatedLoading = useSelector((state) => state.freeJob.relatedLoading);
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const user = useSelector((state) => state.auth.user);
    const hasApplied = useSelector((state) => state.application.hasApplied);
    const isJobSaved = useSelector((state) => state.savedJob.isJobSaved);
    const savedJobs = useSelector((state) => state.savedJob.savedJobs);
    const averageRating = useSelector((state) => state.rating.averageRating);

    const [coverLetter, setCoverLetter] = useState("");
    const [showApplyForm, setShowApplyForm] = useState(false);

    // Fetch job details
    useEffect(() => {
        if (!id) return;
        dispatch(getJobById(id));
        dispatch(getRelatedJobs(id));
    }, [id, dispatch]);

    // Fetch auth-dependent data
    useEffect(() => {
        if (isLoggedIn && id) {
            dispatch(checkApplicationForJob(id));
            dispatch(checkIfSaved(id));
            dispatch(getSavedJobs());
            dispatch(
                getAverageRating({
                    rateableType: "App\\Models\\FreeJob",
                    rateableId: id,
                })
            );
        }
    }, [isLoggedIn, id, dispatch]);

    const handleSaveToggle = () => {
        if (!isLoggedIn) {
            navigate("/login");
            return;
        }
        if (isJobSaved) {
            const savedEntry = (savedJobs || []).find(
                (s) => Number(s.job?.id) === Number(id)
            );
            const savedJobId = savedEntry?.id;
            if (savedJobId) {
                dispatch(unsaveJob({ savedJobId, jobId: id }));
            } else {
                dispatch(checkIfSaved(id));
            }
        } else {
            dispatch(saveJob(id));
        }
    };

    const handleApply = () => {
        if (!isLoggedIn) {
            navigate("/login");
            return;
        }
        setShowApplyForm(true);
    };

    const handleSubmitApplication = (e) => {
        e.preventDefault();
        dispatch(applyToJob({ jobId: id, coverLetter }));
        setShowApplyForm(false);
    };

    // Parse skills from either `skills_required` or `skills` field
    const rawSkills = job?.skills_required || job?.skills || "";
    const skillsList = rawSkills
        ? String(rawSkills)
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
        : [];

    // Filter out current job from related
    const filteredRelated = (relatedJobs || []).filter(
        (r) => Number(r.id) !== Number(id)
    );

    return (
        <div
            style={{
                width: "100%",
                backgroundColor: "#fff",
                overflow: "hidden",
                textAlign: "left",
                fontSize: "18px",
                color: "#5e6670",
                fontFamily: "Inter, sans-serif",
            }}
        >
            <PageHeader title="Job Details" crumb="Details" />

            {/* Loading */}
            {loading && (
                <div style={{ textAlign: "center", padding: "80px 0" }}>
                    <div
                        style={{
                            width: "40px",
                            height: "40px",
                            border: "4px solid #e4e5e8",
                            borderTop: "4px solid #0a65cc",
                            borderRadius: "50%",
                            margin: "0 auto",
                            animation: "spin 0.8s linear infinite",
                        }}
                    />
                    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                    <p style={{ marginTop: "16px", fontSize: "14px", color: "#767f8c" }}>
                        Loading job details...
                    </p>
                </div>
            )}

            {!loading && job && (
                <div style={{ margin: "48px 12%", minHeight: "400px" }}>
                    {/* Main Job Card */}
                    <div
                        style={{
                            background: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #e4e5e8",
                            boxShadow: "1px 3px 12px rgba(0, 0, 0, 0.75)",
                            padding: "32px",
                            marginBottom: "24px",
                        }}
                    >
                        {/* Title + Image Row */}
                        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: "20px" }}>
                            <div style={{ flex: "1" }}>
                                <h1 style={{ fontSize: "32px", fontWeight: "600", color: "#18191c", margin: "0 0 12px 0" }}>
                                    {job.title}
                                </h1>
                                <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                                    {job.employment_type && (
                                        <div
                                            style={{
                                                borderRadius: "3px",
                                                backgroundColor: "rgba(247, 155, 45, 0.5)",
                                                padding: "4px 8px",
                                                fontSize: "12px",
                                                fontWeight: "600",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            {job.employment_type}
                                        </div>
                                    )}
                                    {job.location && (
                                        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", color: "#767f8c" }}>
                                            <span>📍 {job.location}</span>
                                        </div>
                                    )}
                                    {job.salary && (
                                        <div style={{ fontSize: "16px", fontWeight: "500", color: "#0a65cc" }}>
                                            Salary: ${job.salary}
                                        </div>
                                    )}
                                    {job.category?.name && (
                                        <div
                                            style={{
                                                borderRadius: "3px",
                                                backgroundColor: "rgba(3, 125, 194, 0.1)",
                                                padding: "4px 8px",
                                                fontSize: "12px",
                                                fontWeight: "600",
                                                color: "#0a65cc",
                                            }}
                                        >
                                            {job.category.name}
                                        </div>
                                    )}
                                    {averageRating > 0 && (
                                        <div style={{ fontSize: "14px", color: "#767f8c" }}>
                                            ⭐ {Number(averageRating).toFixed(1)} / 5
                                        </div>
                                    )}
                                    {job.is_featured === 1 || job.is_featured === true ? (
                                        <div
                                            style={{
                                                borderRadius: "3px",
                                                backgroundColor: "rgba(39, 194, 0, 0.15)",
                                                padding: "4px 8px",
                                                fontSize: "12px",
                                                fontWeight: "600",
                                                color: "#27c200",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            Featured
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                            <img
                                style={{ width: "80px", height: "80px", borderRadius: "8px", objectFit: "cover" }}
                                src={job.job_image || "/placeholder-image.png"}
                                alt={job.title}
                            />
                        </div>

                        {/* Author */}
                        <div style={{ marginTop: "24px", padding: "16px", background: "#f6fbfc", borderRadius: "8px", display: "flex", alignItems: "center", gap: "12px" }}>
                            <div style={{ fontWeight: "500", color: "#18191c" }}>Posted by:</div>
                            <div style={{ color: "#0a65cc", fontWeight: "500" }}>{job.user?.name || "Unknown"}</div>
                            {job.created_at && (
                                <div style={{ fontSize: "14px", color: "#767f8c" }}>
                                    {new Date(job.created_at).toLocaleDateString()}
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        {job.description && (
                            <div style={{ marginTop: "24px" }}>
                                <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#18191c", marginBottom: "12px" }}>
                                    Job Description
                                </h2>
                                <p style={{ fontSize: "16px", lineHeight: "28px", color: "#5e6670", whiteSpace: "pre-wrap" }}>
                                    {job.description}
                                </p>
                            </div>
                        )}

                        {/* Skills */}
                        {skillsList.length > 0 && (
                            <div style={{ marginTop: "24px" }}>
                                <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#18191c", marginBottom: "12px" }}>
                                    Required Skills
                                </h2>
                                <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "8px" }}>
                                    {skillsList.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                padding: "6px 14px",
                                                background: "rgba(3, 125, 194, 0.1)",
                                                borderRadius: "4px",
                                                fontSize: "14px",
                                                color: "#0a65cc",
                                            }}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div style={{ marginTop: "32px", display: "flex", flexDirection: "row", gap: "16px", flexWrap: "wrap" }}>
                            {!hasApplied ? (
                                <button
                                    onClick={handleApply}
                                    style={{
                                        padding: "12px 32px",
                                        background: "#0a65cc",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "4px",
                                        fontSize: "16px",
                                        fontWeight: "600",
                                        cursor: "pointer",
                                        transition: "all 0.3s",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.background = "#084d9e")}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = "#0a65cc")}
                                >
                                    Apply Now
                                </button>
                            ) : (
                                <div
                                    style={{
                                        padding: "12px 32px",
                                        background: "rgba(39, 194, 0, 0.15)",
                                        color: "#27c200",
                                        borderRadius: "4px",
                                        fontSize: "16px",
                                        fontWeight: "600",
                                    }}
                                >
                                    ✓ You have applied
                                </div>
                            )}

                            <button
                                onClick={handleSaveToggle}
                                style={{
                                    padding: "12px 32px",
                                    background: isJobSaved ? "#27c200" : "#fff",
                                    color: isJobSaved ? "#fff" : "#0a65cc",
                                    border: isJobSaved ? "none" : "1px solid #cee0f5",
                                    borderRadius: "4px",
                                    fontSize: "16px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                    transition: "all 0.3s",
                                }}
                            >
                                {isJobSaved ? "✓ Saved" : "Save Job"}
                            </button>
                        </div>

                        {/* Cover Letter Form */}
                        {showApplyForm && !hasApplied && (
                            <form onSubmit={handleSubmitApplication} style={{ marginTop: "24px", padding: "20px", background: "#f6fbfc", borderRadius: "8px" }}>
                                <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#18191c", marginBottom: "12px" }}>
                                    Write a cover letter (optional)
                                </h3>
                                <textarea
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    rows={4}
                                    placeholder="Tell the employer why you're the right fit..."
                                    style={{
                                        width: "100%",
                                        padding: "12px",
                                        border: "1px solid #e4e5e8",
                                        borderRadius: "4px",
                                        fontSize: "14px",
                                        fontFamily: "inherit",
                                        resize: "vertical",
                                        boxSizing: "border-box",
                                    }}
                                />
                                <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
                                    <button
                                        type="submit"
                                        style={{
                                            padding: "10px 24px",
                                            background: "#0a65cc",
                                            color: "#fff",
                                            border: "none",
                                            borderRadius: "4px",
                                            fontSize: "14px",
                                            fontWeight: "600",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Submit Application
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowApplyForm(false)}
                                        style={{
                                            padding: "10px 24px",
                                            background: "#fff",
                                            color: "#5e6670",
                                            border: "1px solid #e4e5e8",
                                            borderRadius: "4px",
                                            fontSize: "14px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Back Link */}
                    <div style={{ textAlign: "center", marginTop: "24px" }}>
                        <Link
                            to="/freejobs"
                            style={{
                                color: "#0a65cc",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                            }}
                        >
                            ← Back to Jobs List
                        </Link>
                    </div>
                </div>
            )}

            {/* Not Found */}
            {!loading && !job && (
                <div style={{ textAlign: "center", padding: "80px 0" }}>
                    <div style={{ fontSize: "20px", color: "#5e6670" }}>Job not found</div>
                    <Link to="/freejobs" style={{ color: "#0a65cc", textDecoration: "none" }}>
                        Back to jobs
                    </Link>
                </div>
            )}

            {/* Related Jobs Section */}
            {!loading && filteredRelated.length > 0 && (
                <div style={{ margin: "0 12% 48px" }}>
                    <h2 style={{ fontSize: "22px", fontWeight: "600", color: "#18191c", marginBottom: "20px" }}>
                        Related Jobs
                    </h2>
                    {relatedLoading ? (
                        <p style={{ fontSize: "14px", color: "#767f8c" }}>Loading related jobs...</p>
                    ) : (
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                gap: "24px",
                            }}
                        >
                            {filteredRelated.slice(0, 4).map((rJob) => (
                                <Link
                                    key={rJob.id}
                                    to={`/freejobs/${rJob.id}`}
                                    style={{ textDecoration: "none", color: "inherit" }}
                                >
                                    <CardJob jobObjet={rJob} />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default FreeJobShow;
