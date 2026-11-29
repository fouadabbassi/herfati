import { useCallback, useEffect, useState } from "react";
import Instance from "../api/axiosConfig";
import PageHeader from "../Compenents/PageHeader";

const statCards = [
    { key: "total_users", label: "Total Users" },
    { key: "total_jobs", label: "Total Jobs" },
    { key: "total_companies", label: "Total Companies" },
    { key: "pending_applications", label: "Pending Applications" },
    { key: "active_jobs", label: "Active Jobs" },
];

// Laravel list endpoints may return a bare array or a paginated envelope.
const asList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
};

const readError = (error, fallback) =>
    error?.response?.data?.message || error?.message || fallback;

function AdminDashboard() {
    const [stats, setStats] = useState({});
    const [reports, setReports] = useState([]);
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const [notice, setNotice] = useState(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [statsResponse, reportsResponse, categoriesResponse] = await Promise.all([
                Instance.get("/admin/dashboard/stats"),
                Instance.get("/admin/reports"),
                Instance.get("/admin/job-categories"),
            ]);
            setStats(statsResponse.data || {});
            setReports(asList(reportsResponse.data));
            setCategories(asList(categoriesResponse.data));
        } catch (err) {
            setError(readError(err, "Unable to load admin data."));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const resolveReport = async (id) => {
        setBusy(true);
        setError(null);
        setNotice(null);
        try {
            await Instance.put(`/admin/reports/${id}/resolve`);
            setNotice(`Report ${id} resolved.`);
            await load();
        } catch (err) {
            setError(readError(err, "Unable to resolve the report."));
        } finally {
            setBusy(false);
        }
    };

    const createCategory = async (event) => {
        event.preventDefault();
        const name = categoryName.trim();
        if (!name) return;
        setBusy(true);
        setError(null);
        setNotice(null);
        try {
            await Instance.post("/admin/job-categories", { name });
            setCategoryName("");
            setNotice(`Category "${name}" created.`);
            await load();
        } catch (err) {
            setError(readError(err, "Unable to create the category."));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#F1F2F4] text-left text-[#18191C]">
            <PageHeader title="Admin Dashboard" crumb="Admin" />

            <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8">
                {error && (
                    <div
                        role="alert"
                        className="mb-6 rounded-[8px] border border-[#E4E5E8] border-l-4 border-l-[#F79B2D] bg-white p-5 text-sm text-[#18191C]"
                    >
                        {error}
                    </div>
                )}

                {notice && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="mb-6 rounded-[8px] border border-[#CEE0F5] bg-white p-5 text-sm text-[#0A65CC]"
                    >
                        {notice}
                    </div>
                )}

                {loading ? (
                    <div role="status" className="flex items-center justify-center py-20 text-xl text-[#0A65CC]">
                        Loading...
                    </div>
                ) : (
                    <>
                        <section aria-labelledby="admin-stats-heading">
                            <h2 id="admin-stats-heading" className="mb-5 text-xl font-semibold text-[#18191C]">
                                Overview
                            </h2>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(3,368px)]">
                                {statCards.map((card) => (
                                    <div
                                        key={card.key}
                                        className="rounded-[8px] border border-[#E4E5E8] bg-white p-5"
                                    >
                                        <div className="text-[32px] font-bold leading-[1.1] text-[#18191C]">
                                            {stats[card.key] ?? 0}
                                        </div>
                                        <div className="mt-1 text-sm text-[#767F8C]">{card.label}</div>
                                    </div>
                                ))}
                            </div>

                            {stats.users_by_role && (
                                <div className="mt-5 rounded-[8px] border border-[#E4E5E8] bg-white p-5">
                                    <h3 className="mb-3 text-base font-semibold text-[#18191C]">Users by role</h3>
                                    <ul className="flex flex-wrap gap-3">
                                        {Object.entries(stats.users_by_role).map(([role, count]) => (
                                            <li
                                                key={role}
                                                className="rounded-[3px] border border-[#CEE0F5] px-3 py-2 text-sm text-[#767F8C]"
                                            >
                                                <span className="font-semibold text-[#0A65CC]">{role}</span>: {count}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </section>

                        <section
                            aria-labelledby="reports-heading"
                            className="mt-10 rounded-[8px] border border-[#E4E5E8] bg-white p-5 md:p-8"
                        >
                            <h2 id="reports-heading" className="mb-5 text-xl font-semibold text-[#18191C]">
                                Reports
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm">
                                    <caption className="sr-only">Reported items awaiting resolution</caption>
                                    <thead>
                                        <tr className="border-b border-[#E4E5E8] text-[#767F8C]">
                                            <th scope="col" className="px-3 py-3 font-semibold">ID</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Reason</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reports.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="px-3 py-6 text-[#767F8C]">
                                                    No reports found.
                                                </td>
                                            </tr>
                                        ) : (
                                            reports.map((report) => {
                                                const reportId = report.id ?? report._id ?? report.uuid;
                                                return (
                                                    <tr
                                                        key={`report-${reportId ?? report.reason ?? report.title}`}
                                                        className="border-b border-[#E4E5E8]"
                                                    >
                                                        <td className="px-3 py-3 text-[#18191C]">{reportId}</td>
                                                        <td className="px-3 py-3 text-[#767F8C]">
                                                            {report.reason ?? report.title ?? report.description ?? "-"}
                                                        </td>
                                                        <td className="px-3 py-3 text-[#767F8C]">{report.status ?? "-"}</td>
                                                        <td className="px-3 py-3">
                                                            <button
                                                                type="button"
                                                                disabled={busy || !reportId}
                                                                onClick={() => resolveReport(reportId)}
                                                                aria-label={`Resolve report ${reportId}`}
                                                                className="rounded-[4px] border border-[#CEE0F5] px-4 py-2 font-semibold text-[#0A65CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0275B1] disabled:cursor-not-allowed disabled:text-[#767F8C]"
                                                            >
                                                                Resolve
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
                            <div className="rounded-[8px] border border-[#E4E5E8] bg-white p-5 md:p-8">
                                <h2 id="categories-heading" className="mb-5 text-xl font-semibold text-[#18191C]">
                                    Job Categories
                                </h2>
                                <ul className="flex flex-wrap gap-3">
                                    {categories.length === 0 ? (
                                        <li className="text-sm text-[#767F8C]">No categories found.</li>
                                    ) : (
                                        categories.map((category) => (
                                            <li
                                                key={`category-${category.id ?? category.name}`}
                                                className="rounded-[3px] bg-[#E7F0FA] px-3 py-2 text-sm text-[#18191C]"
                                            >
                                                {category.name ?? "Unnamed category"}
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </div>

                            <form
                                onSubmit={createCategory}
                                aria-labelledby="categories-heading"
                                className="rounded-[8px] border border-[#E4E5E8] bg-white p-5 md:p-8"
                            >
                                <h2 className="mb-5 text-xl font-semibold text-[#18191C]">Create Category</h2>
                                <label htmlFor="category-name" className="mb-2 block text-sm text-[#767F8C]">
                                    Category name
                                </label>
                                <input
                                    id="category-name"
                                    name="category-name"
                                    type="text"
                                    value={categoryName}
                                    onChange={(event) => setCategoryName(event.target.value)}
                                    placeholder="Category name"
                                    className="w-full rounded-[4px] border border-[#E4E5E8] px-4 py-2 text-[#18191C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A65CC]"
                                />
                                <button
                                    type="submit"
                                    disabled={busy || !categoryName.trim()}
                                    className="mt-4 rounded-[4px] bg-[#0A65CC] px-6 py-2 font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0275B1] disabled:cursor-not-allowed disabled:bg-[#767F8C]"
                                >
                                    Create
                                </button>
                            </form>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
