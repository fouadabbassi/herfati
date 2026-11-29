import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCompanyById, getCompanyJobs } from "../redux/companySlice";
import { getAverageRating } from "../redux/ratingSlice";
import CardJob from "../Compenents/card-job";
import PageHeader from "../Compenents/PageHeader";

const CompanyShow = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const company = useSelector((state) => state.company.currentCompany);
    const detailsLoading = useSelector((state) => state.company.detailsLoading);
    const companyJobs = useSelector((state) => state.company.companyJobs);
    const jobsLoading = useSelector((state) => state.company.jobsLoading);
    const averageRating = useSelector((state) => state.rating.averageRating);
    const totalRatings = useSelector((state) => state.rating.totalRatings);

    useEffect(() => {
        if (id) {
            dispatch(getCompanyById(id));
            dispatch(getCompanyJobs(id));
            dispatch(getAverageRating({
                rateableType: "App\\Models\\Company",
                rateableId: id,
            }));
        }
    }, [id, dispatch]);

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="Company" crumb="Company Details" />

            {detailsLoading && (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            )}

            {!detailsLoading && company && (
                <div className="mx-[12%] my-12 min-h-[400px]">
                    {/* Company Detail Card */}
                    <div className="bg-white rounded-lg border border-[#e4e5e8] shadow-[1px_3px_12px_rgba(0,0,0,0.75)] p-8 mb-6">
                        <div className="flex flex-row justify-between items-start gap-5">
                            <div className="flex-1">
                                <h1 className="text-[28px] font-semibold text-[#18191c] mb-3">
                                    {company.name}
                                </h1>
                                {company.address && (
                                    <div className="flex items-center gap-1 text-sm text-[#767f8c] mb-2">
                                        <span>📍 {company.address}</span>
                                    </div>
                                )}
                                {company.user?.name && (
                                    <div className="text-sm text-[#767f8c] mb-2">
                                        Created by: <span className="text-[#18191c] font-medium">{company.user.name}</span>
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
                            {company.image ? (
                                <img
                                    src={company.image}
                                    alt={company.name}
                                    className="w-20 h-20 rounded-lg object-cover"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-lg bg-[rgba(3,125,194,0.1)] flex items-center justify-center text-[32px] font-semibold text-[#0a65cc]">
                                    {company.name?.[0]?.toUpperCase() || "C"}
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        {company.description && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-[#18191c] mb-3">
                                    About the Company
                                </h2>
                                <p className="text-base leading-7 text-[#5e6670] whitespace-pre-wrap">
                                    {company.description}
                                </p>
                            </div>
                        )}

                        {/* Created date */}
                        {company.created_at && (
                            <div className="mt-4">
                                <span className="text-sm text-[#767f8c]">Member since: </span>
                                <span className="text-sm text-[#18191c] font-medium">
                                    {new Date(company.created_at).toLocaleDateString()}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Company Jobs */}
                    <div className="mt-8">
                        <h2 className="text-xl font-semibold text-[#18191c] mb-4">
                            Company Jobs
                        </h2>

                        {jobsLoading ? (
                            <div className="flex items-center justify-center py-10">
                                <div className="text-lg text-[#0a65cc]">Loading jobs...</div>
                            </div>
                        ) : companyJobs && companyJobs.length > 0 ? (
                            <div className="flex flex-row flex-wrap items-start gap-4">
                                {companyJobs.map((job) => (
                                    <CardJob key={job.id} jobObjet={job} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-[#767f8c]">
                                No jobs posted by this company yet.
                            </div>
                        )}
                    </div>

                    {/* Back Link */}
                    <div className="text-center mt-8">
                        <Link
                            to="/companys"
                            className="text-[#0a65cc] no-underline text-sm font-medium hover:underline"
                        >
                            ← Back to Companies List
                        </Link>
                    </div>
                </div>
            )}

            {!detailsLoading && !company && (
                <div className="text-center py-20">
                    <div className="text-xl text-[#5e6670]">Company not found</div>
                    <Link to="/companys" className="text-[#0a65cc] no-underline mt-2 inline-block">
                        Back to companies
                    </Link>
                </div>
            )}
        </div>
    );
};

export default CompanyShow;
