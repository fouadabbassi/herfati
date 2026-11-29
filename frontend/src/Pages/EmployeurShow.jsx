import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserById } from "../redux/authSlice";
import { getAverageRating } from "../redux/ratingSlice";
import PageHeader from "../Compenents/PageHeader";

const EmployeurShow = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.selectedUser);
    const loading = useSelector((state) => state.auth.loading);
    const averageRating = useSelector((state) => state.rating.averageRating);
    const totalRatings = useSelector((state) => state.rating.totalRatings);

    useEffect(() => {
        if (id) {
            dispatch(getUserById(id));
            dispatch(getAverageRating({
                rateableType: "App\\Models\\User",
                rateableId: id,
            }));
        }
    }, [id, dispatch]);

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="Candidate Profile" crumb="Candidate Profile" />

            {loading && (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            )}

            {!loading && user && (
                <div className="mx-[12%] my-12 min-h-[400px]">
                    {/* Profile Card */}
                    <div className="bg-white rounded-lg border border-[#e4e5e8] shadow-[1px_3px_12px_rgba(0,0,0,0.75)] p-8 mb-6">
                        <div className="flex flex-row justify-between items-start gap-5">
                            <div className="flex flex-row items-center gap-5">
                                {user.profile_image ? (
                                    <img
                                        src={user.profile_image}
                                        alt={user.name}
                                        className="w-[100px] h-[100px] rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-[100px] h-[100px] rounded-full bg-[rgba(3,125,194,0.1)] flex items-center justify-center text-4xl font-semibold text-[#0a65cc]">
                                        {user.name?.[0]?.toUpperCase() || "U"}
                                    </div>
                                )}
                                <div>
                                    <h1 className="text-[28px] font-semibold text-[#18191c] mb-2">
                                        {user.name}
                                    </h1>
                                    {user.address && (
                                        <div className="flex items-center gap-1 text-sm text-[#767f8c] mb-1">
                                            <span>📍 {user.address}</span>
                                        </div>
                                    )}
                                    {averageRating > 0 && (
                                        <div className="text-sm text-[#767f8c]">
                                            ⭐ {Number(averageRating).toFixed(1)} / 5
                                            {totalRatings > 0 && (
                                                <span className="ml-1">({totalRatings} reviews)</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Message Button */}
                            <Link
                                to={`/chat/${user.id}`}
                                className="rounded-[5px] bg-[#0a65cc] hover:bg-[#054a99] text-white text-sm font-bold px-6 py-3 transition-all duration-300 no-underline shrink-0"
                            >
                                💬 Send Message
                            </Link>
                        </div>

                        {/* Skills */}
                        {user.skills && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-[#18191c] mb-3">
                                    Skills
                                </h2>
                                <div className="flex flex-row flex-wrap gap-2">
                                    {String(user.skills).split(",").map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3.5 py-1.5 bg-[rgba(3,125,194,0.1)] rounded text-sm text-[#0a65cc]"
                                        >
                                            {skill.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Personal Info Grid */}
                        <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
                            {[
                                { label: "Phone", value: user.phone_number },
                                { label: "Email", value: user.email },
                                { label: "Nationality", value: user.nationality },
                                { label: "Gender", value: user.gender },
                                { label: "Date of Birth", value: user.date_of_birth },
                                { label: "Education", value: user.education },
                                { label: "Languages", value: user.languages },
                            ].filter((item) => item.value).map((item, idx) => (
                                <div key={idx} className="p-4 bg-[#f6fbfc] rounded-lg">
                                    <div className="text-xs text-[#767f8c] mb-1">{item.label}</div>
                                    <div className="text-sm text-[#18191c] font-medium">{item.value}</div>
                                </div>
                            ))}
                        </div>

                        {/* Work Experience */}
                        {user.work_experience && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-[#18191c] mb-3">
                                    Work Experience
                                </h2>
                                <p className="text-base leading-7 text-[#5e6670] whitespace-pre-wrap">
                                    {user.work_experience}
                                </p>
                            </div>
                        )}

                        {/* Certifications */}
                        {user.certifications && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-[#18191c] mb-3">
                                    Certifications
                                </h2>
                                <p className="text-base leading-7 text-[#5e6670] whitespace-pre-wrap">
                                    {user.certifications}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Back Link */}
                    <div className="text-center mt-6">
                        <Link
                            to="/candidats"
                            className="text-[#0a65cc] no-underline text-sm font-medium hover:underline"
                        >
                            ← Back to Candidates List
                        </Link>
                    </div>
                </div>
            )}

            {!loading && !user && (
                <div className="text-center py-20">
                    <div className="text-xl text-[#5e6670]">Profile not found</div>
                    <Link to="/candidats" className="text-[#0a65cc] no-underline mt-2 inline-block">
                        Back to candidates
                    </Link>
                </div>
            )}
        </div>
    );
};

export default EmployeurShow;
