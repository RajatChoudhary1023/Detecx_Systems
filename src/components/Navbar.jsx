import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi'; // Hamburger and Close icons
import { FiMail } from 'react-icons/fi';
import LightLogo from '../logo/White_LM.svg'
import DarkLogo from '../logo/Black_OGLM.svg'
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);


  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setScrolledPastHero(true);
      } else {
        setScrolledPastHero(false);
      }
    };
  
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed top-4 inset-x-0 z-50">
      <div className="max-w-screen-xl mx-auto bg-white/30 backdrop-blur-md border border-white/20 rounded-xl shadow-lg flex items-center justify-between px-6 sm:px-8 py-3 transition-all duration-300">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={scrolledPastHero ? DarkLogo : LightLogo}
            alt="Logo"
            className="h-7 w-7 object-contain"
          />
          <span
            className={`font-semibold text-sm sm:text-base ${
              scrolledPastHero ? "text-black" : "text-white"
            }`}
          >
            DETECX
          </span>
        </div>

        {/* Center: Navigation Links */}
        <div
          className={`hidden md:flex flex-1 justify-center space-x-9 text-sm ${
            scrolledPastHero ? "text-black" : "text-white"
          }`}
        >
          <a href="#" className="hover:underline transition">
            Product
          </a>
          <a href="#" className="hover:underline transition">
            Reviews
          </a>
          <a href="#" className="hover:underline transition">
            Benefits
          </a>
          <a href="#" className="hover:underline transition">
            Pricing
          </a>
          <a href="#" className="hover:underline transition">
            Changelog
          </a>
        </div>

        {/* Right: CTA Button (Desktop) */}

        <div className="hidden md:block">
          <button
            className={`inline-flex items-center gap-2 py-2.5 px-5 rounded-xl text-sm font-semibold border shadow-md transition-all duration-200 transform focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer
            ${
              scrolledPastHero
                ? "bg-[#4086ff] text-white border-[#ffffff] hover:bg-blue-700 focus:ring-blue-500"
                : "bg-white text-[#4086ff] border-blue-100 hover:bg-white hover:text-blue-700 focus:ring-blue-500"
            }`}
          >
            <FiMail size={18} />
            Contact Us
          </button>
        </div>

        {/* Right: Mobile Hamburger */}
        <div className="md:hidden ml-auto">
          <button
            onClick={toggleMobileMenu}
            className="text-gray-800 hover:text-black focus:outline-none"
          >
            {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 p-4 bg-white/90 backdrop-blur-md border border-white/30 rounded-xl shadow-lg text-sm space-y-4">
          <a href="#" className="block text-gray-700 hover:text-gray-900">
            Product
          </a>
          <a href="#" className="block text-gray-700 hover:text-gray-900">
            Reviews
          </a>
          <a href="#" className="block text-gray-700 hover:text-gray-900">
            Benefits
          </a>
          <a href="#" className="block text-gray-700 hover:text-gray-900">
            Pricing
          </a>
          <a href="#" className="block text-gray-700 hover:text-gray-900">
            Changelog
          </a>
          <button className="w-full inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:text-blue-700 py-2.5 px-5 rounded-xl text-sm font-semibold border border-blue-100 shadow-md hover:shadow-lg transition-all duration-200 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer">
            <FiMail size={18} />
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
