import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto p-5">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-cyan-950">Contact Us</h1>
          <p className="text-gray-600 mt-3">
            We'd love to hear from you
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-2 gap-10">

          {/* Contact Form */}
          <div className="shadow shadow-gray-700 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-700"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-700"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-700"
              />

              <button
                type="submit"
                className="bg-red-700 hover:bg-cyan-950 text-white px-6 py-3 rounded-2xl"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="shadow shadow-gray-700 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-cyan-950 mb-6">
              Contact Information
            </h2>

            <ul className="space-y-4 text-gray-700">
              <li>
                <strong>Email:</strong> support@yourstore.com
              </li>
              <li>
                <strong>Phone:</strong> +91 98765 43210
              </li>
              <li>
                <strong>Address:</strong> New Delhi, India
              </li>
              <li>
                <strong>Working Hours:</strong> Mon - Sat (9AM - 6PM)
              </li>
            </ul>

            <Link
              to="/"
              className="inline-block mt-6 bg-green-700 hover:bg-cyan-950
                         text-white px-6 py-3 rounded-2xl"
            >
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
