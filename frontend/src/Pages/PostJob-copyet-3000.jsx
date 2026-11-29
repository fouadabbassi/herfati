import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PostJob = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        salary: "",
        location: "",
        type: "full-time",
        job_image: "",
        expires_at: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSubmitError(null);
        try {
            // TODO: Connect to API
            console.log("Submitting job:", formData);
            navigate("/freejobs");
        } catch (err) {
            setSubmitError(err?.message || "Failed to post job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full bg-background-light min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                    <div className="leading-7 font-medium">Post a Job</div>
                    <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                        <div className="leading-5">Home</div>
                        <div className="leading-5">/</div>
                        <div className="leading-5 text-text">Post Job</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <h1 className="text-3xl font-bold text-text mb-6">Create New Job Posting</h1>

                    {submitError && (
                        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                            {submitError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-text mb-2">
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g., Senior Frontend Developer"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-2">
                                Job Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={6}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Describe the job requirements, responsibilities, and qualifications..."
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Salary *
                                </label>
                                <input
                                    type="text"
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="e.g., 50000"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="e.g., Casablanca, Morocco"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Job Type *
                                </label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                >
                                    <option value="full-time">Full-Time</option>
                                    <option value="part-time">Part-Time</option>
                                    <option value="contract">Contract</option>
                                    <option value="internship">Internship</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Job Image URL
                                </label>
                                <input
                                    type="url"
                                    name="job_image"
                                    value={formData.job_image}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="https://example.com/image.jpg"
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-2">
                                Expiration Date
                            </label>
                            <input
                                type="date"
                                name="expires_at"
                                value={formData.expires_at}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                disabled={loading}
                            />
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <button
                                type="button"
                                onClick={() => navigate("/freejobs")}
                                className="px-6 py-2 border border-border rounded-lg text-text hover:bg-background-light transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Posting..." : "Post Job"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PostJob;



