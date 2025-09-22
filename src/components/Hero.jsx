import React from 'react';
import Silk from '../React-bits/HeroBackground';
import { MdKeyboardArrowDown, MdRocketLaunch } from 'react-icons/md';

const Hero = () => {
  return (
    <div className="relative w-full">
      {/* Hero Section with Background */}
      <div className="h-screen md:h-[100vh] relative">
        <Silk
          speed={5}
          scale={1}
          color="#3A87F3"
          noiseIntensity={1.5}
          rotation={0}
          className="w-full h-full"
        />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center text-white z-10">
          {/* Hero Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 text-white drop-shadow-lg">
            Put More Cash Back in Your Pocket.
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-lg lg:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore our platform, discover new opportunities, and connect with
            experts. We're here to help you achieve your goals and grow your
            potential.
          </p>

          <button className="inline-flex items-center gap-2 bg-white text-blue-600 hover:text-blue-700 py-3 px-6 rounded-xl text-lg font-semibold border border-blue-100 shadow-md hover:shadow-lg transition-all duration-200 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer">
            <MdRocketLaunch className="text-xl" />
            Get Started
          </button>

          {/* Scroll Down Button */}
          <a
            href="#faq"
            aria-label="Scroll down to next section"
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 border-2 border-white rounded-full flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all duration-300  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white">
              <MdKeyboardArrowDown size={28} />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
