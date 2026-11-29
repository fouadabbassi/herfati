import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGroups } from "../redux/groupSlice";
import { Link } from "react-router-dom";
import CardTeam from "../Compenents/card-team";
import PageHeader from "../Compenents/PageHeader";
import Button from "../Compenents/button";

const TeamList = () => {
    const dispatch = useDispatch();
    const groups = useSelector((state) => state.group.groups);
    const loading = useSelector((state) => state.group.loading);
    const pagination = useSelector((state) => state.group.pagination);
    const [page, setPage] = useState(1);
    const [arrNembre, setArrNumbers] = useState([]);

    useEffect(() => {
        if (page > 2) {
            setArrNumbers([page - 2, page - 1, page, page + 1, page + 2]);
        } else {
            setArrNumbers([1, 2, 3, 4, 5]);
        }
    }, [page]);

    useEffect(() => {
        dispatch(getGroups({ page }));
    }, [page, dispatch]);

    const lastPage = pagination?.last_page || 1;

    const handleNextPage = () => {
        if (page < lastPage) {
            setPage(page + 1);
        }
    };

    const handlePrevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-text-muted font-inter">
            <PageHeader title="Teams" crumb="Teams" />

            <div className="flex justify-end pr-8 md:pr-36 pt-6">
                <Link to="/teams/create" className="no-underline">
                    <Button text="Create Group" size="medium" />
                </Link>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            ) : (
                <div className="my-12 mx-[4%] md:mx-[12%] min-h-[400px] flex flex-row flex-wrap items-start justify-start gap-8">
                    {(groups || []).map((group) => (
                        <div key={group.id} className="flex justify-center">
                            <CardTeam
                                teamObjet={{
                                    id: group.id,
                                    name: group.name,
                                    description: group.description || "",
                                    location: group.location || "",
                                    members_count: group.members_count || 0,
                                }}
                                to={`/teams/${group.id}`}
                            />
                        </div>
                    ))}

                    {(!groups || groups.length === 0) && !loading && (
                        <div className="w-full text-center py-16 text-text-muted">
                            No teams found yet. Create the first group!
                        </div>
                    )}
                </div>
            )}

            {/* Pagination */}
            <div className="w-auto flex flex-row items-center justify-center gap-4 text-center text-sm mb-12">
                <button
                    onClick={handlePrevPage}
                    disabled={page <= 1}
                    className="rounded-[84px] bg-[#ecf9ea] flex items-center justify-center p-3 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    aria-label="Previous page"
                >
                    <img
                        className="w-6 h-6 overflow-hidden shrink-0"
                        alt="Previous"
                        src="/arrow-back.svg"
                    />
                </button>

                {arrNembre.map((nember, index) => (
                    <div
                        key={index}
                        onClick={() => setPage(nember)}
                        className={`w-12 relative rounded-[50px] h-12 leading-5 font-medium flex items-center justify-center cursor-pointer transition-all ${
                            page === nember
                                ? "bg-[#0a65cc] text-white"
                                : "bg-white text-black border border-gray-200 hover:border-[#0a65cc] hover:text-[#0a65cc]"
                        }`}
                    >
                        {nember}
                    </div>
                ))}

                <button
                    onClick={handleNextPage}
                    disabled={page >= lastPage}
                    className="rounded-[84px] bg-[#ecf9ea] flex items-center justify-center p-3 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    aria-label="Next page"
                >
                    <img
                        className="w-6 h-6 overflow-hidden shrink-0"
                        alt="Next"
                        src="/arrow-forward2.svg"
                    />
                </button>
            </div>
        </div>
    );
};

export default TeamList;
