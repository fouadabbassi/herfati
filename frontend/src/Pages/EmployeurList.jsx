import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../redux/authSlice";
import CardCandidat from "../Compenents/card-candidat";
import PageHeader from "../Compenents/PageHeader";

const EmployeurList = () => {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.auth.users);
    const loading = useSelector((state) => state.auth.loading);
    const pagination = useSelector((state) => state.auth.pagination);
    const [page, setPage] = useState(1);
    const [arrNembre, setArrNumbers] = useState([]);

    // Calculate total pages from backend meta
    const totalPages = pagination?.last_page || 5;

    useEffect(() => {
        const start = Math.max(1, page - 2);
        const end = Math.min(totalPages, start + 4);
        const adjustedStart = Math.max(1, end - 4);
        const pages = [];
        for (let i = adjustedStart; i <= end; i++) {
            pages.push(i);
        }
        setArrNumbers(pages);
    }, [page, totalPages]);

    useEffect(() => {
        dispatch(getUsers(page));
    }, [page, dispatch]);

    const handleNextPage = () => {
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    const handlePrevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="Candidats" crumb="Candidats" />

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            ) : (
                <div
                    className="mx-[12%] my-12 min-h-[400px] flex flex-row flex-wrap items-start content-between justify-between p-1 box-border text-[#18191c] gap-4"
                >
                    {(users || []).map((userObjet) => (
                        <CardCandidat key={userObjet.id} userObjet={userObjet} />
                    ))}
                    {(!users || users.length === 0) && (
                        <div className="w-full text-center py-20 text-[#767f8c]">
                            No candidates found.
                        </div>
                    )}
                </div>
            )}

            <div className="w-auto flex flex-row items-center justify-center gap-4 text-sm mb-12">
                <div
                    onClick={handlePrevPage}
                    className="rounded-full bg-[#ecf9ea] flex items-center p-3 cursor-pointer hover:bg-[#d4f2ce] transition-colors"
                >
                    <img
                        className="w-6 h-6 overflow-hidden shrink-0"
                        alt="Previous"
                        src="/arrow-back.svg"
                    />
                </div>

                {arrNembre.map((nember) => (
                    <div
                        key={nember}
                        onClick={() => setPage(nember)}
                        className="w-12 h-12 rounded-full font-medium flex items-center justify-center cursor-pointer transition-all"
                        style={{
                            backgroundColor: page === nember ? "#0a65cc" : "#fff",
                            color: page === nember ? "#fff" : "#000",
                            border: page === nember ? "none" : "1px solid #ddd",
                        }}
                    >
                        {nember}
                    </div>
                ))}

                <div
                    onClick={handleNextPage}
                    className="rounded-full bg-[#ecf9ea] flex items-center p-3 cursor-pointer hover:bg-[#d4f2ce] transition-colors"
                >
                    <img
                        className="w-6 h-6 overflow-hidden shrink-0"
                        alt="Next"
                        src="/arrow-forward2.svg"
                    />
                </div>
            </div>
        </div>
    );
};

export default EmployeurList;
