import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createJobAction } from "../redux/freeJobSlice";
import PageHeader from "../Compenents/PageHeader";

const PostJob = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.freeJob.loading);
    const error = useSelector((state) => state.freeJob.error);
    const successMessage = useSelector((state) => state.freeJob.successMessage);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        salary: "",
        location: "",
        employment_type: "full-time",
        experience_required: "",
        education_required: "",
        skills_required: "",
        language_requirements: "",
        job_image: null,
    });
    const [submitError, setSubmitError] = useState("");

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "job_image" && files && files[0]) {
            setFormData({
                ...formData,
                [name]: files[0],
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitError("");

        if (!formData.title || !formData.description) {
            setSubmitError("Please fill in the required fields (title and description).");
            return;
        }

        // بناء FormData لرفع الملف بشكل صحيح
        const form = new FormData();
        form.append("title", formData.title);
        form.append("description", formData.description);
        if (formData.salary) form.append("salary", formData.salary);
        if (formData.location) form.append("location", formData.location);
        if (formData.employment_type) form.append("employment_type", formData.employment_type);
        if (formData.experience_required) form.append("experience_required", formData.experience_required);
        if (formData.education_required) form.append("education_required", formData.education_required);
        if (formData.skills_required) form.append("skills_required", formData.skills_required);
        if (formData.language_requirements) form.append("language_requirements", formData.language_requirements);
        if (formData.job_image) form.append("job_image", formData.job_image);

        const result = dispatch(createJobAction(form));

        result.then((res) => {
            if (res.type.endsWith("/fulfilled")) {
                navigate("/freejobs");
            } else {
                const err = res.payload?.message || res.payload?.errors?.title?.[0] || "Failed to post the job.";
                setSubmitError(err);
            }
        });
    };

    return (
        <div className="w-full bg-[#f6fbfc] min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <PageHeader title="Post a Job" />

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <h1 className="text-3xl font-bold text-[#18191c] mb-6">Create New Job Posting</h1>

                    {(submitError || error) && (
                        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                            {submitError || error}
                        </div>
                    )}

                    {successMessage && (
                        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-2">
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                placeholder="e.g., Senior Frontend Developer"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-2">
                                Job Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={6}
                                className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                placeholder="Describe the job requirements, responsibilities, and qualifications..."
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Salary *
                                </label>
                                <input
                                    type="text"
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    placeholder="e.g., 50000"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    placeholder="e.g., Casablanca, Morocco"
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Job Type *
                                </label>
                                <select
                                    name="employment_type"
                                    value={formData.employment_type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    required
                                    disabled={loading}
                                >
                                    <option value="full-time">Full-Time</option>
                                    <option value="part-time">Part-Time</option>
                                    <option value="contract">Contract</option>
                                    <option value="internship">Internship</option>
                                    <option value="remote">Remote</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Job Image
                                </label>
                                <input
                                    type="file"
                                    name="job_image"
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    accept="image/*"
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Experience Required
                                </label>
                                <input
                                    type="text"
                                    name="experience_required"
                                    value={formData.experience_required}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    placeholder="e.g., 3-5 years"
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Education Required
                                </label>
                                <input
                                    type="text"
                                    name="education_required"
                                    value={formData.education_required}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    placeholder="e.g., Bachelor's degree"
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-2">
                                Skills Required
                            </label>
                            <input
                                type="text"
                                name="skills_required"
                                value={formData.skills_required}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                placeholder="e.g., JavaScript, React, Node.js"
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-2">
                                Language Requirements
                            </label>
                            <input
                                type="text"
                                name="language_requirements"
                                value={formData.language_requirements}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                placeholder="e.g., Arabic, French, English"
                                disabled={loading}
                            />
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <button
                                type="button"
                                onClick={() => navigate("/freejobs")}
                                className="px-6 py-2 border border-[#e4e5e8] rounded-lg text-[#5e6670] hover:bg-[#f6fbfc] transition-colors"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-2 bg-[#0a65cc] text-white rounded-lg hover:bg-[#084d9e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
