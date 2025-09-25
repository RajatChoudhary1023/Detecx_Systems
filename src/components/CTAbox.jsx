import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const CTABox = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* CTA Box - smaller width than container */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(https://t3.ftcdn.net/jpg/14/07/75/34/240_F_1407753433_t5JmmWYtyVxjqadM5h6Z1ERDnsPH0OHE.jpg)' }}>

            {/* Content */}
            <div className="relative z-10 text-center px-8 md:px-12 lg:px-16 py-12 md:py-16">
              {/* Welcome badge */}
              <div className="inline-block bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                Welcome to Detecx
              </div>

              {/* Main heading */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                Refresh your brand and get ready{' '}
                <span className="italic text-blue-200">for what's next.</span>
              </h2>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                {/* Primary CTA Button */}
                <button className="flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg cursor-pointer">
                  Get Started
                  <FiArrowRight size={20} />
                </button>

                {/* Secondary CTA Button with avatar */}
                <button className="flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-colors duration-200">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">D</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium">Grab 15 minutes with us</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Open and ready
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTABox;
