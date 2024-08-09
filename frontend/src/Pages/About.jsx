const About = () => {
    return (
        <div className="w-full bg-background-light min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
                <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-36 text-center text-text">
                    <div className="leading-7 font-medium">About Us</div>
                    <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                        <div className="leading-5">Home</div>
                        <div className="leading-5">/</div>
                        <div className="leading-5 text-text">About</div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 mt-8">
                    <h1 className="text-4xl font-bold text-text mb-6">About Herfati</h1>
                    
                    <div className="prose max-w-none space-y-6">
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Herfati is an innovative platform designed to facilitate job search and recruitment.
                            We connect talented professionals with opportunities that match their skills and aspirations.
                        </p>

                        <div>
                            <h2 className="text-2xl font-semibold text-text mb-4">Our Mission</h2>
                            <p className="text-text-secondary">
                                To revolutionize the job market by creating a seamless connection between job seekers
                                and employers, making the recruitment process more efficient and accessible for everyone.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold text-text mb-4">What We Offer</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-primary-light rounded-lg p-6">
                                    <h3 className="font-semibold text-text mb-2">For Job Seekers</h3>
                                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                                        <li>Browse thousands of job opportunities</li>
                                        <li>Create and manage your profile</li>
                                        <li>Save jobs for later</li>
                                        <li>Track your applications</li>
                                    </ul>
                                </div>
                                <div className="bg-primary-light rounded-lg p-6">
                                    <h3 className="font-semibold text-text mb-2">For Employers</h3>
                                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                                        <li>Post job openings easily</li>
                                        <li>Find qualified candidates</li>
                                        <li>Manage applications</li>
                                        <li>Build your company profile</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold text-text mb-4">Our Statistics</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-4 bg-primary-light rounded-lg">
                                    <div className="text-3xl font-bold text-primary mb-2">175,324</div>
                                    <div className="text-text-muted">Live Jobs</div>
                                </div>
                                <div className="text-center p-4 bg-primary-light rounded-lg">
                                    <div className="text-3xl font-bold text-primary mb-2">97,354</div>
                                    <div className="text-text-muted">Companies</div>
                                </div>
                                <div className="text-center p-4 bg-primary-light rounded-lg">
                                    <div className="text-3xl font-bold text-primary mb-2">847,154</div>
                                    <div className="text-text-muted">Candidates</div>
                                </div>
                                <div className="text-center p-4 bg-primary-light rounded-lg">
                                    <div className="text-3xl font-bold text-primary mb-2">7,532</div>
                                    <div className="text-text-muted">New Jobs</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;



