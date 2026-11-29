import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { createGroupAction } from "../redux/groupSlice";
import PageHeader from "../Compenents/PageHeader";
import Button from "../Compenents/button";

const TeamCreate = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const loading = useSelector((state) => state.group.loading);
    const error = useSelector((state) => state.group.error);

    const [form, setForm] = useState({
        name: "",
        description: "",
        location: "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        setForm((prev) => ({ ...prev, image: e.target.files?.[0] || null }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name", form.name);
        data.append("description", form.description);
        if (form.location) data.append("location", form.location);
        if (form.image) data.append("image", form.image);

        try {
            const result = await dispatch(createGroupAction(data)).unwrap();
            if (result) {
                navigate("/teams");
            }
        } catch (err) {
            // error handled via redux state
        }
    };

    const inputClass =
        "mt-1 block w-full h-10 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#0a65cc]";
    const labelClass = "block text-sm font-medium text-text";

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-text-muted font-inter">
            <PageHeader title="Create Group" crumb="Create Group" />

            <div className="my-12 mx-[4%] md:mx-[25%] min-h-[400px]">
                <div className="bg-white rounded-lg border border-gray-200 shadow-[1px_3px_12px_rgba(0,0,0,0.75)] p-8">
                    <h1 className="text-2xl font-semibold text-text m-0 mb-2">Create a New Group</h1>
                    <p className="text-sm text-text-muted mb-6">
                        Fill in the details below to create your team.
                    </p>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className={labelClass}>
                                Group Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Frontend Developers"
                                className={inputClass}
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className={labelClass}>
                                Description *
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                                rows={4}
                                placeholder="Describe what this group is about..."
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#0a65cc] resize-y"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label htmlFor="location" className={labelClass}>
                                Location
                            </label>
                            <input
                                id="location"
                                name="location"
                                type="text"
                                value={form.location}
                                onChange={handleChange}
                                placeholder="e.g. Casablanca, Morocco"
                                className={inputClass}
                            />
                        </div>

                        {/* Image upload */}
                        <div>
                            <label htmlFor="image" className={labelClass}>
                                Group Image
                            </label>
                            <input
                                id="image"
                                name="image"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="mt-1 block w-full text-sm text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#0a65cc] file:text-white file:font-semibold hover:file:bg-[#054a99] file:cursor-pointer"
                            />
                            {form.image && (
                                <p className="mt-2 text-xs text-text-muted">
                                    Selected: {form.image.name}
                                </p>
                            )}
                        </div>

                        {/* Submit */}
                        <div className="flex items-center gap-4 pt-2">
                            <Button text={loading ? "Creating..." : "Create Group"} disabled={loading} />
                            <Link
                                to="/teams"
                                className="text-[#0a65cc] no-underline text-sm font-medium"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TeamCreate;
