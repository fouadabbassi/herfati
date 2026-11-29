import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCompanies } from "../redux/companySlice";
import { Link } from "react-router-dom";
import CardCompanie from "../Compenents/card-companie";
import PageHeader from "../Compenents/PageHeader";
import Button from "../Compenents/button";

const CompanyList = () => {
    const dispatch = useDispatch();
    const companies = useSelector((state) => state.company.companies);
    const loading = useSelector((state) => state.company.loading);
    const pagination = useSelector((state) => state.company.pagination);
    const [page, setPage] = useState(1);
    const [arrNembre, setArrNumbers] = useState([]);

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
        dispatch(getCompanies({ page }));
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
            {/* Header with Add Company button */}
            <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-8 md:px-36 text-center text-[#18191c]">
                <div className="leading-7 font-medium text-lg md:text-xl">Companies</div>
                <div className="flex items-center gap-4">
                    <Link to="/companys/create" className="no-underline">
                        <Button text="+ Add Company" type="primary" size="medium" icon="none" />
                    </Link>
                    <div className="flex flex-row items-start gap-2 text-left text-sm text-[#767f8c]">
                        <Link to="/" className="leading-5 hover:text-[#0a65cc] text-[#767f8c] no-underline">Home</Link>
                        <div className="leading-5">/</div>
                        <div className="leading-5 text-[#18191c]">Companies</div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            ) : (
                <div className="mx-[12%] my-12 min-h-[400px] flex flex-row flex-wrap items-start content-between justify-between p-1 box-border text-[#18191c] gap-4">
                    {(companies || []).map((company) => (
                        <CardCompanie
                            key={company.id}
                            companieObjet={{
                                name: company.name,
                                description: company.description,
                                address: company.address,
                                image: company.image || "/ellipse-800@2x.png",
                            }}
                            to={`/companys/${company.id}`}
                        />
                    ))}
                    {(!companies || companies.length === 0) && (
                        <div className="w-full text-center py-20 text-[#767f8c]">
                            No companies found.
                        </div>
                    )}
                </div>
            )}

            {/* Pagination */}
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

export default CompanyList;
