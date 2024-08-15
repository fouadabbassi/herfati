/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { profileUser, updateProfile } from "../redux/authSlice";

const Profile = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        skills: "",
        profile_image: "",
        phone_number: "",
        date_of_birth: "",
        gender: "",
        nationality: "",
        work_experience: "",
        education: "",
        languages: "",
        certifications: "",
        cv_file: "",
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
                profile_image: user.profile_image || "",
                phone_number: user.phone_number || "",
                date_of_birth: user.date_of_birth || "",
                gender: user.gender || "",
                nationality: user.nationality || "",
                work_experience: user.work_experience || "",
                education: user.education || "",
                languages: user.languages || "",
                certifications: user.certifications || "",
                cv_file: user.cv_file || "",
            });
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (user?.id) {
            dispatch(updateProfile(user.id, formData));
            setIsEditing(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="w-full bg-background-light min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                    <div className="leading-7 font-medium">My Profile</div>
                    <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                        <div className="leading-5">Home</div>
                        <div className="leading-5">/</div>
                        <div className="leading-5 text-text">Profile</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-3xl font-bold text-text">Profile Settings</h1>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                        >
                            {isEditing ? "Cancel" : "Edit Profile"}
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex items-center gap-6 mb-6">
                            {formData.profile_image ? (
                                <img
                                    src={formData.profile_image}
                                    alt="Profile"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-primary-light"
                                />
                            ) : (
                                <div className="w-32 h-32 rounded-full bg-primary-light flex items-center justify-center text-4xl text-primary">
                                    {formData.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            )}
                            {isEditing && (
                                <div>
                                    <label className="block text-sm font-medium text-text mb-2">
                                        Profile Image URL
                                    </label>
                                    <input
                                        type="text"
                                        name="profile_image"
                                        value={formData.profile_image}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter image URL"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Full Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        required
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.name || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Email
                                </label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        required
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.email || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Address
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.address || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Skills
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="e.g., JavaScript, React, Node.js"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.skills || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Phone Number
                                </label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="+1234567890"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.phone_number || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Date of Birth
                                </label>
                                {isEditing ? (
                                    <input
                                        type="date"
                                        name="date_of_birth"
                                        value={formData.date_of_birth}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.date_of_birth || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Gender
                                </label>
                                {isEditing ? (
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.gender || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Nationality
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="nationality"
                                        value={formData.nationality}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="e.g., Moroccan"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.nationality || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Work Experience
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name="work_experience"
                                        value={formData.work_experience}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Describe your work experience..."
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text whitespace-pre-wrap">
                                        {formData.work_experience || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Education
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="education"
                                        value={formData.education}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="e.g., Bachelor's in Computer Science"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.education || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Languages
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="languages"
                                        value={formData.languages}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="e.g., Arabic, French, English"
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text">
                                        {formData.languages || "Not set"}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Certifications
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name="certifications"
                                        value={formData.certifications}
                                        onChange={handleChange}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="List your certifications..."
                                    />
                                ) : (
                                    <p className="px-4 py-2 bg-background-light rounded-lg text-text whitespace-pre-wrap">
                                        {formData.certifications || "Not set"}
                                    </p>
                                )}
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex justify-end gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="px-6 py-2 border border-border rounded-lg text-text hover:bg-background-light transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;



