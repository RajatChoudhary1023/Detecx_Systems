import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed inset-x-4 top-4 z-50 bg-white/30 backdrop-blur-md border border-white/20 rounded-xl shadow-lg flex items-center justify-between px-8 py-5">
      
      {/* Left side: Logo Image */}
      <div className="flex items-center space-x-2">
        <img src="your-image-path.jpg" alt="Logo" className="h-8 w-8 object-contain" />
        <span className="font-semibold text-gray-800">Your Company</span>
      </div>

      {/* Middle Navigation Items */}
      <div className="flex space-x-15 ml-8">
        <a href="#" className="text-gray-700 hover:text-gray-900">Product</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Reviews</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Benefits</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Pricing</a>
        <a href="#" className="text-gray-700 hover:text-gray-900">Changelog</a>
      </div>

      {/* Right fixed Button */}
      <div>
        <button className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-700 transition">
          Get Clover
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
