/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { profileUser, updateProfile, changePassword } from "../redux/authSlice";
import { Link } from "react-router-dom";
import PageHeader from "../Compenents/PageHeader";

const Profile = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        skills: "",
        phone_number: "",
        date_of_birth: "",
        gender: "",
        nationality: "",
        work_experience: "",
        education: "",
        languages: "",
        certifications: "",
        social_links: "",
        profile_image: null,
        cv_file: null,
    });
    const [passwordData, setPasswordData] = useState({
        current_password: "",
        new_password: "",
        new_password_confirmation: "",
    });

    useEffect(() => {
        dispatch(profileUser());
    }, [dispatch]);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                address: user.address || "",
                skills: user.skills || "",
                phone_number: user.phone_number || "",
                date_of_birth: user.date_of_birth || "",
                gender: user.gender || "",
                nationality: user.nationality || "",
                work_experience: user.work_experience || "",
                education: user.education || "",
                languages: user.languages || "",
                certifications: user.certifications || "",
                social_links: user.social_links || "",
                profile_image: null,
                cv_file: null,
            });
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // بناء FormData لرفع الملفات (صور و CV)
        const fd = new FormData();
        Object.keys(formData).forEach((key) => {
            const value = formData[key];
            if (value !== null && value !== undefined && value !== "") {
                fd.append(key, value);
            }
        });

        const result = dispatch(updateProfile(fd));
        result.then((res) => {
            if (res.type.endsWith("/fulfilled")) {
                setIsEditing(false);
            }
        });
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if ((name === "profile_image" || name === "cv_file") && files && files[0]) {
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

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value,
        });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (passwordData.new_password !== passwordData.new_password_confirmation) {
            alert("New passwords do not match!");
            return;
        }
        const result = dispatch(changePassword(passwordData));
        result.then((res) => {
            if (res.type.endsWith("/fulfilled")) {
                alert("Password changed successfully!");
                setPasswordData({
                    current_password: "",
                    new_password: "",
                    new_password_confirmation: "",
                });
                setShowPasswordForm(false);
            } else {
                const msg = res.payload?.message || "Failed to change password";
                alert(msg);
            }
        });
    };

    return (
        <div className="w-full bg-[#f6fbfc] min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <PageHeader title="My Profile" />

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-3xl font-bold text-[#18191c]">Profile Settings</h1>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-6 py-2 bg-[#0a65cc] text-white rounded-lg hover:bg-[#084d9e] transition-colors"
                        >
                            {isEditing ? "Cancel" : "Edit Profile"}
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex items-center gap-6 mb-6">
                            {user?.profile_image ? (
                                <img
                                    src={user.profile_image}
                                    alt="Profile"
                                    className="w-32 h-32 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-32 h-32 rounded-full bg-[rgba(3,125,194,0.1)] flex items-center justify-center text-4xl text-[#0a65cc]">
                                    {formData.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            )}
                            {isEditing && (
                                <div>
                                    <label className="block text-sm font-medium text-[#18191c] mb-2">
                                        Profile Image (file)
                                    </label>
                                    <input
                                        type="file"
                                        name="profile_image"
                                        onChange={handleChange}
                                        accept="image/*"
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Full Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        required
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.name || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Email
                                </label>
                                <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                    {formData.email || "Not set"}
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Address
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.address || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Skills
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="e.g., JavaScript, React, Node.js"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.skills || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Phone Number
                                </label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="+1234567890"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.phone_number || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Date of Birth
                                </label>
                                {isEditing ? (
                                    <input
                                        type="date"
                                        name="date_of_birth"
                                        value={formData.date_of_birth}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.date_of_birth || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Gender
                                </label>
                                {isEditing ? (
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.gender || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Nationality
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="nationality"
                                        value={formData.nationality}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="e.g., Moroccan"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.nationality || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Work Experience
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name="work_experience"
                                        value={formData.work_experience}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="Describe your work experience..."
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c] whitespace-pre-wrap">
                                        {formData.work_experience || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Education
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="education"
                                        value={formData.education}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="e.g., Bachelor's in Computer Science"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.education || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Languages
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="languages"
                                        value={formData.languages}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="e.g., Arabic, French, English"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.languages || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Certifications
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name="certifications"
                                        value={formData.certifications}
                                        onChange={handleChange}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="List your certifications..."
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c] whitespace-pre-wrap">
                                        {formData.certifications || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Social Links
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="social_links"
                                        value={formData.social_links}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                        placeholder="e.g., https://linkedin.com/in/username"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-[#f6fbfc] rounded-lg text-[#18191c]">
                                        {formData.social_links || "Not set"}
                                    </p>
                                )}
                            </div>

                            {isEditing && (
                                <div>
                                    <label className="block text-sm font-medium text-[#18191c] mb-2">
                                        CV File
                                    </label>
                                    <input
                                        type="file"
                                        name="cv_file"
                                        onChange={handleChange}
                                        accept=".pdf,.doc,.docx"
                                        className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg"
                                    />
                                </div>
                            )}
                        </div>

                        {isEditing && (
                            <div className="flex justify-end gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="px-6 py-2 border border-[#e4e5e8] rounded-lg text-[#5e6670] hover:bg-[#f6fbfc] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-[#0a65cc] text-white rounded-lg hover:bg-[#084d9e] transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>

                {/* قسم تغيير كلمة المرور */}
                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-[#18191c]">Change Password</h2>
                        <button
                            onClick={() => setShowPasswordForm(!showPasswordForm)}
                            className="px-6 py-2 bg-[#0a65cc] text-white rounded-lg hover:bg-[#084d9e] transition-colors"
                        >
                            {showPasswordForm ? "Cancel" : "Change Password"}
                        </button>
                    </div>

                    {showPasswordForm && (
                        <form onSubmit={handlePasswordSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Current Password *
                                </label>
                                <input
                                    type="password"
                                    name="current_password"
                                    value={passwordData.current_password}
                                    onChange={handlePasswordChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    New Password *
                                </label>
                                <input
                                    type="password"
                                    name="new_password"
                                    value={passwordData.new_password}
                                    onChange={handlePasswordChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    required
                                    minLength={8}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#18191c] mb-2">
                                    Confirm New Password *
                                </label>
                                <input
                                    type="password"
                                    name="new_password_confirmation"
                                    value={passwordData.new_password_confirmation}
                                    onChange={handlePasswordChange}
                                    className="w-full px-4 py-2 border border-[#e4e5e8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a65cc]"
                                    required
                                    minLength={8}
                                />
                            </div>

                            <div className="flex justify-end gap-4 pt-4">
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-[#0a65cc] text-white rounded-lg hover:bg-[#084d9e] transition-colors"
                                >
                                    Update Password
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
