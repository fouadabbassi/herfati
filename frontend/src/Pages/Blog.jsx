import { Link } from "react-router-dom";
import { useState } from "react";

const Blog = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const categories = ["All", "Career Tips", "Job Market", "Interview", "Resume", "Networking"];

    const blogPosts = [
        {
            id: 1,
            title: "10 Tips for Acing Your Next Job Interview",
            excerpt: "Learn the essential strategies to impress hiring managers and land your dream job.",
            author: "Sarah Johnson",
            date: "March 15, 2024",
            category: "Interview",
            image: "/blog-1.jpg",
        },
        {
            id: 2,
            title: "How to Write a Standout Resume in 2024",
            excerpt: "Discover the latest resume trends and best practices to make your application stand out.",
            author: "Michael Chen",
            date: "March 10, 2024",
            category: "Resume",
            image: "/blog-2.jpg",
        },
        {
            id: 3,
            title: "The Future of Remote Work",
            excerpt: "Exploring how remote work is reshaping the job market and what it means for job seekers.",
            author: "Emily Rodriguez",
            date: "March 5, 2024",
            category: "Job Market",
            image: "/blog-3.jpg",
        },
        {
            id: 4,
            title: "Networking Strategies That Actually Work",
            excerpt: "Practical tips for building meaningful professional connections in the digital age.",
            author: "David Thompson",
            date: "February 28, 2024",
            category: "Networking",
            image: "/blog-4.jpg",
        },
        {
            id: 5,
            title: "Career Change: When and How to Make the Leap",
            excerpt: "A comprehensive guide to successfully transitioning to a new career path.",
            author: "Lisa Anderson",
            date: "February 20, 2024",
            category: "Career Tips",
            image: "/blog-5.jpg",
        },
        {
            id: 6,
            title: "Salary Negotiation: Get What You Deserve",
            excerpt: "Master the art of salary negotiation with these proven strategies and techniques.",
            author: "James Wilson",
            date: "February 15, 2024",
            category: "Career Tips",
            image: "/blog-6.jpg",
        },
    ];

    const filteredPosts =
        selectedCategory === "all"
            ? blogPosts
            : blogPosts.filter((post) => post.category.toLowerCase() === selectedCategory.toLowerCase());

    return (
        <div className="w-full bg-white min-h-screen">
            {/* Header */}
            <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-8 md:px-36 text-center text-text">
                <div className="leading-7 font-medium text-lg md:text-xl">Blog</div>
                <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
                    <Link to="/" className="leading-5 hover:text-primary">Home</Link>
                    <div className="leading-5">/</div>
                    <div className="leading-5 text-text">Blog</div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-8 py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                    Career Insights & Job Market News
                </h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                    Stay updated with the latest trends, tips, and insights to advance your career.
                </p>
            </div>

            {/* Category Filter */}
            <div className="max-w-7xl mx-auto px-8 mb-8">
                <div className="flex flex-wrap gap-3 justify-center">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category.toLowerCase())}
                            className={`px-6 py-2 rounded-full transition-colors ${
                                selectedCategory === category.toLowerCase()
                                    ? "bg-primary text-white"
                                    : "bg-background-light text-text hover:bg-primary-light"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="max-w-7xl mx-auto px-8 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                        >
                            <div className="h-48 bg-primary-light flex items-center justify-center">
                                {post.image ? (
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="text-4xl text-primary">📝</div>
                                )}
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-3 py-1 bg-primary-light text-primary rounded-full text-xs font-semibold">
                                        {post.category}
                                    </span>
                                    <span className="text-text-muted text-sm">{post.date}</span>
                                </div>
                                <h2 className="text-xl font-bold text-text mb-2 hover:text-primary transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-text-secondary mb-4 line-clamp-2">{post.excerpt}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center">
                                            <span className="text-primary text-xs font-semibold">
                                                {post.author.split(" ").map((n) => n[0]).join("")}
                                            </span>
                                        </div>
                                        <span className="text-sm text-text-muted">{post.author}</span>
                                    </div>
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="text-primary hover:text-primary-dark font-semibold text-sm"
                                    >
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📰</div>
                        <h2 className="text-2xl font-semibold text-text mb-2">No Posts Found</h2>
                        <p className="text-text-muted">Try selecting a different category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Blog;

