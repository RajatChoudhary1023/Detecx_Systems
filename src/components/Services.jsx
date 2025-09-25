import React, { useEffect, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function ServicesSection() {
  const services = [
    {
      id: '01',
      title: 'AI Automation',
      description:
        'We build responsive, high-performance websites using modern frameworks like React, Next.js, and more.',
      image: 'https://img.freepik.com/free-vector/vector-seamless-ai-microchip-blue-background-horizontally-vertically-repeatable_8130-3108.jpg?t=st=1758824619~exp=1758828219~hmac=350f02da8f4cc41e5e7c157a48f4dc074ef5170fb303557fb3ceff1c41c8a8a8&w=1480',
    },
    {
      id: '02',
      title: 'UI/UX Design',
      description:
        'Crafting intuitive and delightful user experiences through clean and user-centered design.',
      image: 'https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg?t=st=1758825248~exp=1758828848~hmac=c1d119b1a4df4de7d3f899a15aa67170745143d0f8db6b350b446d02165e2d9f&w=1480',
    },
    {
      id: '03',
      title: 'Software as a service(SAAS)',
      description:
        'Reach your target audience effectively with SEO, social media strategies, and paid campaigns.',
      image: 'https://img.freepik.com/free-photo/saas-concept-collage_23-2149399295.jpg?t=st=1758825397~exp=1758828997~hmac=c19c88fc8fb13e547913a549d49a8da2a54aebe2b0e3518fe3ec0557fb7bb931&w=1480',
    },
    {
      id: '04',
      title: 'Mobile App & Web Development',
      description:
        'Build fast, scalable mobile apps for both iOS and Android with native or hybrid technologies.',
      image: 'https://img.freepik.com/free-vector/desktop-smartphone-app-development_23-2148683810.jpg?t=st=1758825435~exp=1758829035~hmac=9d032e6bb1bc0950e61e29ac1501db4c99916089a21b51dc69135c24322e3f0c&w=1480',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [services.length]);

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Dynamic Description */}
          <div className="bg-gradient-to-tr from-white to-blue-100 p-8 lg:p-12 rounded-2xl h-full flex flex-col justify-center transition-all duration-500">
            <AnimatePresence mode="wait">
              <motion.div
                key={services[activeIndex].id} // make sure 'id' is unique
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  {services[activeIndex].title}
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {services[activeIndex].description}
                </p>
                <button className="inline-flex items-center px-6 py-3 border border-[#4086ff] text-[#4086ff] font-medium rounded-full hover:bg-[#4086ff] hover:text-white transition-colors duration-200 w-fit cursor-pointer group">
                  View More
                  <FiArrowRight className="ml-2 text-lg transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right - Service Cards */}
          <div className="grid grid-cols-2 gap-4">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.id}
                  className={`bg-gradient-to-tr from-white to-blue-100 p-1 lg:p-1 rounded-2xl aspect-square flex flex-col justify-end items-start transform transition-all duration-500 ${
                    isActive
                      ? "scale-105 ring-4 ring-[#4086ff] ring-opacity-70 shadow-lg z-10"
                      : "scale-100 opacity-80"
                  }`}
                >
                  {/* Service Image fills entire box with 1px white border */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-xl border border-white"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

