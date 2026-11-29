import { Link } from "react-router-dom";

const Pricing = () => {
    const plans = [
        {
            name: "Basic",
            price: "Free",
            period: "Forever",
            features: [
                "Browse all jobs",
                "Apply to 5 jobs per month",
                "Basic profile",
                "Email support",
            ],
            popular: false,
        },
        {
            name: "Professional",
            price: "29",
            period: "per month",
            features: [
                "Unlimited job applications",
                "Advanced profile features",
                "Priority support",
                "Job alerts",
                "Resume builder",
                "Application tracking",
            ],
            popular: true,
        },
        {
            name: "Enterprise",
            price: "99",
            period: "per month",
            features: [
                "Everything in Professional",
                "Dedicated account manager",
                "Custom integrations",
                "Advanced analytics",
                "Team collaboration",
                "API access",
            ],
            popular: false,
        },
    ];

    return (
        <div className="w-full bg-white min-h-screen">
            {/* Header */}
            <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-8 md:px-36 text-center text-text">
                <div className="leading-7 font-medium text-lg md:text-xl">Pricing</div>
                <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                    <Link to="/" className="leading-5 hover:text-primary">Home</Link>
                    <div className="leading-5">/</div>
                    <div className="leading-5 text-text">Pricing</div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-8 py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                    Choose the Perfect Plan for You
                </h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-12">
                    Flexible pricing plans designed to help you find your dream job or the perfect candidate.
                </p>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-lg shadow-lg p-8 border-2 ${
                                plan.popular
                                    ? "border-primary scale-105"
                                    : "border-border"
                            } relative`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-text">
                                    {plan.price === "Free" ? plan.price : `$${plan.price}`}
                                </span>
                                {plan.period && (
                                    <span className="text-text-muted ml-2">{plan.period}</span>
                                )}
                            </div>
                            <ul className="space-y-3 mb-8 text-left">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <svg
                                            className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        <span className="text-text-secondary">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <button
                                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                                    plan.popular
                                        ? "bg-primary text-white hover:bg-primary-dark"
                                        : "bg-primary-light text-primary hover:bg-primary hover:text-white"
                                }`}
                            >
                                Get Started
                            </button>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="mt-20 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-text mb-8 text-center">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="font-semibold text-text mb-2">
                                Can I change my plan later?
                            </h3>
                            <p className="text-text-secondary">
                                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="font-semibold text-text mb-2">
                                What payment methods do you accept?
                            </h3>
                            <p className="text-text-secondary">
                                We accept all major credit cards, PayPal, and bank transfers for enterprise plans.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="font-semibold text-text mb-2">
                                Is there a free trial?
                            </h3>
                            <p className="text-text-secondary">
                                Yes, all paid plans come with a 14-day free trial. No credit card required.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;

