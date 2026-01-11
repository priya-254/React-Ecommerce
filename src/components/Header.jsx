import React from "react";
import { useContext } from "react";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { context } from "../pages/Store";

export default function Header() {
  const {cart} = useContext(context)
  return (
    <div className="w-full bg-green-700">
      <div className="max-w-7xl mx-auto">
        <header className=" text-white shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
            {/* Logo */}
            <div className="text-2xl font-bold">EcoWorld</div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="hover:text-green-400">
                Home
              </Link>
              <Link to="/about" className="hover:text-green-400">
                About
              </Link>
              <Link to="/category" className="hover:text-green-400">
                Category
              </Link>
              <Link to="/blog" className="hover:text-green-400">
                Blog
              </Link>
              <Link to="/contact" className="hover:text-green-400">
                Contact
              </Link>
            </nav>

           

            <div className="flex gap-4">
             <Link to="/cart" className="relative">
            <FaCartShopping className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">{cart.length}</span>
          </Link>
              <FaUser />
            </div>
            
          </div>
        </header>
      </div>
    </div>
  );
}
