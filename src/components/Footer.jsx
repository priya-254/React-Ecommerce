import React from 'react'

export default function Footer() {
  return (
    <div className="w-full bg-green-700 mt-5">
        <div className="max-w-7xl mx-auto">
            <footer className=" text-white py-10 px-6">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
    
    {/* Logo & About */}
    <div>
      <h2 className="text-2xl font-bold mb-4">EcoWorld</h2>
      <p className="text-gray-300 text-sm">
        Building a sustainable future with eco-friendly solutions and green initiatives.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li><a href="#" className="hover:text-green-400">Home</a></li>
        <li><a href="#" className="hover:text-green-400">About Us</a></li>
        <li><a href="#" className="hover:text-green-400">Projects</a></li>
        <li><a href="#" className="hover:text-green-400">Contact</a></li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Resources</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li><a href="#" className="hover:text-green-400">Blog</a></li>
        <li><a href="#" className="hover:text-green-400">Sustainability</a></li>
        <li><a href="#" className="hover:text-green-400">Reports</a></li>
        <li><a href="#" className="hover:text-green-400">FAQs</a></li>
      </ul>
    </div>

    {/* Newsletter */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
      <p className="text-gray-300 text-sm mb-3">Subscribe to our newsletter for updates.</p>
      <div className="flex items-center">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="w-full px-3 py-2 rounded-l-lg text-black outline-none"
        />
        <button className="bg-green-600 px-4 py-2 rounded-r-lg hover:bg-green-500">
          Subscribe
        </button>
      </div>
      <div className="flex space-x-4 mt-4">
        <a href="#" className="hover:text-green-400">🌿</a>
        <a href="#" className="hover:text-green-400">🐦</a>
        <a href="#" className="hover:text-green-400">📸</a>
        <a href="#" className="hover:text-green-400">▶️</a>
      </div>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
    © 2025 EcoWorld. All rights reserved.
  </div>
</footer>

        </div>
    </div>
  )
}
