import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { createCompany } from "../redux/companySlice";
import PageHeader from "../Compenents/PageHeader";
import Button from "../Compenents/button";

const CompanyCreate = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const loading = useSelector((state) => state.company.loading);
    const error = useSelector((state) => state.company.error);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        address: "",
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = new FormData();
        payload.append("name", formData.name);
        payload.append("description", formData.description);
        payload.append("address", formData.address);
        if (imageFile) {
            payload.append("image", imageFile);
        }

        try {
            await dispatch(createCompany(payload)).unwrap();
            navigate("/companys");
        } catch (err) {
            // Error is handled by the slice
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-[#5e6670] font-sans">
            <PageHeader title="Add Company" crumb="Add Company" />

            <div className="mx-[12%] my-12 min-h-[400px]">
                <div className="bg-white rounded-lg border border-[#e4e5e8] shadow-[1px_3px_12px_rgba(0,0,0,0.75)] p-8 max-w-2xl">
                    <h2 className="text-xl font-semibold text-[#18191c] mb-6">
                        Company Information
                    </h2>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6 text-sm">
                            {error.message || "Something went wrong. Please try again."}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        {/* Company Name */}
                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-1.5">
                                Company Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter company name"
                                className="w-full h-12 px-4 rounded-lg border border-[#ccd4ec] text-sm text-[#18191c] placeholder:text-[#767f8c] focus:outline-none focus:border-[#0a65cc] focus:ring-1 focus:ring-[#0a65cc] transition-all"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-1.5">
                                Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows={5}
                                placeholder="Describe your company..."
                                className="w-full px-4 py-3 rounded-lg border border-[#ccd4ec] text-sm text-[#18191c] placeholder:text-[#767f8c] focus:outline-none focus:border-[#0a65cc] focus:ring-1 focus:ring-[#0a65cc] transition-all resize-none"
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-1.5">
                                Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                placeholder="Enter company address"
                                className="w-full h-12 px-4 rounded-lg border border-[#ccd4ec] text-sm text-[#18191c] placeholder:text-[#767f8c] focus:outline-none focus:border-[#0a65cc] focus:ring-1 focus:ring-[#0a65cc] transition-all"
                            />
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-sm font-medium text-[#18191c] mb-1.5">
                                Company Image
                            </label>
                            <div className="flex items-center gap-4">
                                <label className="flex-1 h-12 flex items-center justify-center rounded-lg border-2 border-dashed border-[#ccd4ec] text-sm text-[#767f8c] cursor-pointer hover:border-[#0a65cc] hover:text-[#0a65cc] transition-all">
                                    <span>{imageFile ? imageFile.name : "Choose image..."}</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                                {imagePreview && (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4 mt-4">
                            <Button
                                text={loading ? "Creating..." : "Create Company"}
                                type="primary"
                                size="medium"
                                icon="none"
                                disabled={loading}
                                onClick={handleSubmit}
                            />
                            <Link to="/companys" className="no-underline">
                                <Button
                                    text="Cancel"
                                    type="secondary"
                                    size="medium"
                                    icon="none"
                                />
                            </Link>
                        </div>
                    </form>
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
        </div>
    );
};

export default CompanyCreate;
