import React from "react";
import { Link } from "react-router-dom";

export default function Blog() {
  const blogs = [
    {
      id: 1,
      title: "Top 10 Trending Products in 2025",
      description:
        "Discover the most popular products customers are loving this year.",
      image: "https://picsum.photos/400/250?1",
      date: "Jan 10, 2025",
    },
    {
      id: 2,
      title: "How to Choose the Best Smartphone",
      description:
        "A complete buying guide to help you choose the perfect smartphone.",
      image: "https://picsum.photos/400/250?2",
      date: "Jan 15, 2025",
    },
    {
      id: 3,
      title: "Why Online Shopping is the Future",
      description:
        "Explore how e-commerce is transforming the way we shop.",
      image: "https://picsum.photos/400/250?3",
      date: "Jan 20, 2025",
    },
    {
      id: 4,
      title: "Tips to Save Money While Shopping Online",
      description:
        "Smart tips to get the best deals and discounts online.",
      image: "https://picsum.photos/400/250?4",
      date: "Jan 25, 2025",
    },
  ];

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto p-5">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-cyan-950">Our Blog</h1>
          <p className="text-gray-600 mt-3">
            Latest news, articles & shopping tips
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-4 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="shadow shadow-gray-700 rounded-2xl overflow-hidden"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-40 object-cover"
              />

              <div className="p-5">
                <p className="text-sm text-gray-500 mb-2">
                  {blog.date}
                </p>
                <h2 className="text-lg font-bold text-cyan-950 mb-2">
                  {blog.title}
                </h2>
                <p className="text-gray-700 mb-4">
                  {blog.description}
                </p>

                <Link
                  to={`/blog/${blog.id}`}
                  className="inline-block bg-green-700 hover:bg-cyan-950
                             text-white px-4 py-2 rounded-2xl"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
