import { useState } from "react";

const CustomerSupport = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle support ticket submission
        alert("Support ticket submitted! We'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="w-full bg-background-light min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                    <div className="leading-7 font-medium">Customer Support</div>
                    <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                        <div className="leading-5">Home</div>
                        <div className="leading-5">/</div>
                        <div className="leading-5 text-text">Support</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    <div className="bg-white rounded-lg shadow-md p-8">
                        <h2 className="text-2xl font-bold text-text mb-4">Contact Us</h2>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-text mb-2">Phone</h3>
                                <p className="text-text-secondary">+112 634 798 215</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-text mb-2">Email</h3>
                                <p className="text-text-secondary">support@herfati.com</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-text mb-2">Address</h3>
                                <p className="text-text-secondary">
                                    Elgin St. Dallas, Delaware 26000, Settat Sity, Maroc
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-md p-8">
                        <h2 className="text-2xl font-bold text-text mb-4">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Your Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Message *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={5}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <h2 className="text-2xl font-bold text-text mb-4">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <div className="border-b border-border pb-4">
                            <h3 className="font-semibold text-text mb-2">How do I apply for a job?</h3>
                            <p className="text-text-secondary">
                                Browse available jobs, click on a job that interests you, and click the "Apply" button.
                            </p>
                        </div>
                        <div className="border-b border-border pb-4">
                            <h3 className="font-semibold text-text mb-2">How do I post a job?</h3>
                            <p className="text-text-secondary">
                                Navigate to "Post a Job" from your dashboard and fill out the job posting form.
                            </p>
                        </div>
                        <div className="border-b border-border pb-4">
                            <h3 className="font-semibold text-text mb-2">How do I save jobs?</h3>
                            <p className="text-text-secondary">
                                Click the bookmark icon on any job listing to save it for later viewing.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerSupport;



