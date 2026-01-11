import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Category() {
  const [category, setCategory] = useState([]);

  async function getCategory() {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products/categories"
      );
      setCategory(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto p-5">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-cyan-950">
            Product Categories
          </h1>
          <p className="text-gray-600 mt-3">
            Browse products by category
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-4 gap-6">
          {category.map((cat, index) => (
            <Link
              key={index}
              to={`/${cat.slug}`}
              className="shadow shadow-gray-700 p-6 rounded-2xl text-center
                         bg-green-700 hover:bg-cyan-950 text-white transition"
            >
              <h2 className="text-xl font-semibold capitalize">
                {cat.name}
              </h2>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
