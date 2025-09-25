import React from 'react';
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Logo from '../logo/White_LM.svg'
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-8 md:px-16 py-10">
      <div className="max-w-screen-xl mx-auto px-4"> {/* Fixed-width container */}
        {/* Top Section: Logo + Socials */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-8">
          {/* Logo + Company Name */}
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-3">
              <img src={Logo} alt="Logo" className="h-10 w-10" />
              <span className="text-xl font-semibold">DETECX</span>
            </div>

            {/* Page Links under logo */}
            <div className="mt-4 space-y-2 flex flex-row gap-11">
              <a href="/" className="block text-sm text-gray-400 hover:text-white">Home</a>
              <a href="/about" className="block text-sm text-gray-400 hover:text-white">About</a>
              <a href="/services" className="block text-sm text-gray-400 hover:text-white">Services</a>
              <a href="/contact" className="block text-sm text-gray-400 hover:text-white">Contact</a>
            </div>
          </div>

          {/* Social Media Links using react-icons */}
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Detecx systems. All rights reserved.
        </div>
      </div>
    </footer>
    
  );
};

export default Footer;
