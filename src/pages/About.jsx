import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto p-5">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-cyan-950">About Our Store</h1>
          <p className="mt-4 text-gray-600">
            Learn more about who we are and what we offer
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold text-green-700">
              Welcome to Our E-Commerce Store
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We provide a wide range of high-quality products across multiple
              categories. Our goal is to deliver the best shopping experience
              with easy navigation, fast performance, and secure checkout.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This project is built using <strong>React</strong>,{" "}
              <strong>React Router</strong>, <strong>Context API</strong>, and{" "}
              <strong>Tailwind CSS</strong>, with product data powered by the
              DummyJSON API.
            </p>

            <Link
              to="/"
              className="inline-block mt-4 bg-red-700 hover:bg-cyan-950 text-white px-6 py-3 rounded-2xl"
            >
              Back to Home
            </Link>
          </div>

          {/* Right Content */}
          <div className="shadow shadow-gray-700 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold mb-4 text-cyan-950">
              Why Choose Us?
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Wide range of categories</li>
              <li>✔ Easy product filtering</li>
              <li>✔ Add to cart functionality</li>
              <li>✔ Fast & responsive UI</li>
              <li>✔ Modern design with Tailwind</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
