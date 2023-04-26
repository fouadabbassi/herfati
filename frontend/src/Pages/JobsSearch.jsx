import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { getJobs } from "../redux/freeJobSlice";
import CardJob from "../Compenents/card-job";
import Search from "../Compenents/searsh";
import PageHeader from "../Compenents/PageHeader";

const JobsSearch = () => {
    const dispatch = useDispatch();
    const jobs = useSelector((state) => state.freeJob.jobs);
    const loading = useSelector((state) => state.freeJob.loading);
    const pagination = useSelector((state) => state.freeJob.pagination);

    const [searchParams, setSearchParams] = useSearchParams();

    // Read initial values from URL
    const initialSearch = searchParams.get("search") || "";
    const initialLocation = searchParams.get("location") || "";
    const initialPage = Number(searchParams.get("page")) || 1;

    const [searchValue, setSearchValue] = useState(initialSearch);
    const [locationValue, setLocationValue] = useState(initialLocation);
    const [page, setPage] = useState(initialPage);

    const lastPage = pagination?.last_page || 1;
    const currentPage = pagination?.current_page || page;

    const getPageNumbers = useCallback(() => {
        const pages = [];
        let start = Math.max(1, currentPage - 2);
        let end = Math.min(lastPage, start + 4);
        start = Math.max(1, end - 4);
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    }, [currentPage, lastPage]);

    // Fetch when filters change
    useEffect(() => {
        dispatch(
            getJobs({
                page,
                search: searchValue,
                location: locationValue,
            })
        );
    }, [page, dispatch, searchValue, locationValue]);

    // Sync URL params
    useEffect(() => {
        const params = {};
        if (searchValue) params.search = searchValue;
        if (locationValue) params.location = locationValue;
        if (page > 1) params.page = page;
        setSearchParams(params, { replace: true });
    }, [page, searchValue, locationValue, setSearchParams]);

    const handleSearchSubmit = (term) => {
        setSearchValue(term);
        setPage(1);
    };

    const handleCitySelect = (city) => {
        setLocationValue(city);
        setPage(1);
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= lastPage) {
            setPage(newPage);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const pageNumbers = getPageNumbers();

    // Build a display label for the active search
    const searchLabel = [];
    if (searchValue) searchLabel.push(`"${searchValue}"`);
    if (locationValue && locationValue !== "maroc - settat") searchLabel.push(`in ${locationValue}`);
    const searchSummary = searchLabel.length > 0 ? searchLabel.join(" ") : "all jobs";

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
            <PageHeader title="Search Jobs" crumb="Search Results" />

            {/* Search Bar */}
            <div style={{ maxWidth: "780px", margin: "32px auto 0", padding: "0 24px" }}>
                <Search
                    value={searchValue}
                    onChange={setSearchValue}
                    onSubmit={handleSearchSubmit}
                    onSelectCity={handleCitySelect}
                    location={locationValue || "maroc - settat"}
                />
            </div>

            {/* Result Count */}
            {!loading && (
                <div
                    style={{
                        margin: "20px 12% 0",
                        fontSize: "14px",
                        color: "#767f8c",
                    }}
                >
                    {pagination?.total !== undefined ? (
                        <>
                            Found <strong style={{ color: "#18191c" }}>{pagination.total}</strong> results for {searchSummary}
                        </>
                    ) : (
                        <>Search results for {searchSummary}</>
                    )}
                </div>
            )}

            {/* Loading State */}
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
                        Searching jobs...
                    </p>
                </div>
            )}

            {/* Empty State */}
            {!loading && jobs.length === 0 && (
                <div style={{ textAlign: "center", padding: "80px 24px" }}>
                    <img
                        src="/search.svg"
                        alt="No results"
                        style={{ width: "64px", height: "64px", opacity: 0.3, marginBottom: "16px" }}
                    />
                    <div style={{ fontSize: "20px", fontWeight: "500", color: "#18191c", marginBottom: "8px" }}>
                        No jobs found
                    </div>
                    <div style={{ fontSize: "14px", color: "#767f8c" }}>
                        Try different keywords or adjust the location filter.
                    </div>
                </div>
            )}

            {/* Jobs Grid */}
            {!loading && jobs.length > 0 && (
                <div
                    style={{
                        margin: "32px 12%",
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: "24px",
                        padding: "4px",
                        boxSizing: "border-box",
                        color: "#18191c",
                    }}
                >
                    {jobs.map((job) => (
                        <CardJob key={job.id} jobObjet={job} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {!loading && lastPage > 1 && (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "12px",
                        textAlign: "center",
                        fontSize: "14px",
                        margin: "32px 0 48px",
                        flexWrap: "wrap",
                    }}
                >
                    {/* Prev */}
                    <div
                        onClick={() => handlePageChange(currentPage - 1)}
                        style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "50px",
                            backgroundColor: "#ecf9ea",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: currentPage <= 1 ? "not-allowed" : "pointer",
                            opacity: currentPage <= 1 ? 0.5 : 1,
                        }}
                    >
                        <img style={{ width: "24px", height: "24px" }} alt="Previous" src="/arrow-back.svg" />
                    </div>

                    {pageNumbers.map((num) => (
                        <div
                            key={num}
                            onClick={() => handlePageChange(num)}
                            style={{
                                width: "48px",
                                height: "48px",
                                borderRadius: "50px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                backgroundColor: currentPage === num ? "#0a65cc" : "#fff",
                                color: currentPage === num ? "#fff" : "#000",
                                border: currentPage === num ? "none" : "1px solid #ddd",
                                fontWeight: "500",
                                lineHeight: "20px",
                            }}
                        >
                            {num}
                        </div>
                    ))}

                    {/* Next */}
                    <div
                        onClick={() => handlePageChange(currentPage + 1)}
                        style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "50px",
                            backgroundColor: "#ecf9ea",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: currentPage >= lastPage ? "not-allowed" : "pointer",
                            opacity: currentPage >= lastPage ? 0.5 : 1,
                        }}
                    >
                        <img style={{ width: "24px", height: "24px" }} alt="Next" src="/arrow-forward2.svg" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobsSearch;
