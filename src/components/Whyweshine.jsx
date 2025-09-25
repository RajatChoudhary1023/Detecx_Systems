// import React from 'react';
// import {
//   FaPiggyBank,
//   FaChartLine,
//   FaExchangeAlt,
//   FaShieldAlt,
//   FaCogs,
//   FaHeadset,
//   FaStar
// } from 'react-icons/fa';

// const features = [
//   {
//     title: 'Instant Savings',
//     description:
//       'Get immediate savings on every purchase, powered by AI to optimize your transactions in real-time. No setup required, just seamless savings.',
//     icon: <FaPiggyBank size={28} />,
//   },
//   {
//     title: 'Real-Time Insights',
//     description:
//       'Access detailed spending reports and intelligent insights to make smarter financial decisions. Stay informed with transparency at every step.',
//     icon: <FaChartLine size={28} />,
//   },
//   {
//     title: 'Flexible Plans',
//     description:
//       'Choose customizable plans that adapt to your business’s unique needs, offering the flexibility to adjust as your requirements evolve.',
//     icon: <FaExchangeAlt size={28} />,
//   },
//   {
//     title: 'Secure Transactions',
//     description:
//       'Every transaction is protected with the latest encryption technology, ensuring your business is always secure and your data safe.',
//     icon: <FaShieldAlt size={28} />,
//   },
//   {
//     title: 'Adaptive Features',
//     description:
//       'Enjoy automatic adjustments to your savings and plans, tailored to match your business\'s spending patterns and goals.',
//     icon: <FaCogs size={28} />,
//   },
//   {
//     title: 'Dedicated Support',
//     description:
//       'Access personalized assistance whenever you need it from our expert support team, helping you make the most of your benefits.',
//     icon: <FaHeadset size={28} />,
//   },
// ];

// const WhyWeShine = () => {
//   return (
//     <section className="bg-gradient-to-tr from-white to-blue-100 py-12 px-6 md:px-20">
//       <div className="max-w-7xl mx-auto text-center">
//         <div className="flex items-center justify-center gap-2 mb-2 text-blue-500">
//           <FaStar size={16} />
//           <span className="text-sm font-semibold uppercase tracking-wider">Benefits</span>
//         </div>
//         <h1 className="text-3xl md:text-4xl font-bold mb-4">Why We Shine ?</h1>
//         <p className="text-gray-600 max-w-2xl mx-auto mb-10">
//           Leverage the power of AI to automatically optimize your purchases, ensuring you get the best value for your business with every transaction.
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="bg-white p-6 rounded-lg shadow hover:shadow-md transition max-w-sm mx-auto flex flex-col items-start text-justify gap-3"
//             >
//               <div className="text-blue-600">{feature.icon}</div>
//               <h3 className="text-lg font-semibold">{feature.title}</h3>
//               <p className="text-gray-600 text-sm">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyWeShine;

import React from 'react';
import { FaStar} from 'react-icons/fa';
import piggy from '../assets/piggy.webp';

// Assuming the WebP icons are stored in 'src/assets/icons/'
const features = [
  {
    title: 'Instant Savings',
    description:
      'Get immediate savings on every purchase, powered by AI to optimize your transactions in real-time. No setup required, just seamless savings.',
    icon: piggy, // Path to WebP icon
  },
  {
    title: 'Real-Time Insights',
    description:
      'Access detailed spending reports and intelligent insights to make smarter financial decisions. Stay informed with transparency at every step.',
    icon: '/assets/icons/chart-line.webp', // Path to WebP icon
  },
  {
    title: 'Flexible Plans',
    description:
      'Choose customizable plans that adapt to your business’s unique needs, offering the flexibility to adjust as your requirements evolve.',
    icon: '/assets/icons/exchange-alt.webp', // Path to WebP icon
  },
  {
    title: 'Secure Transactions',
    description:
      'Every transaction is protected with the latest encryption technology, ensuring your business is always secure and your data safe.',
    icon: '/assets/icons/shield-alt.webp', // Path to WebP icon
  },
  {
    title: 'Adaptive Features',
    description:
      'Enjoy automatic adjustments to your savings and plans, tailored to match your business\'s spending patterns and goals.',
    icon: '/assets/icons/cogs.webp', // Path to WebP icon
  },
  {
    title: 'Dedicated Support',
    description:
      'Access personalized assistance whenever you need it from our expert support team, helping you make the most of your benefits.',
    icon: '/assets/icons/headset.webp', // Path to WebP icon
  },
];

const WhyWeShine = () => {
  return (
    <section className="bg-gradient-to-tr from-white to-blue-100 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-2 text-blue-500">
          <FaStar size={16} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Benefits
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Why We Shine ?</h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Leverage the power of AI to automatically optimize your purchases,
          ensuring you get the best value for your business with every
          transaction.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition max-w-sm mx-auto flex flex-col items-start text-justify gap-3"
            >
              <div className="text-blue-600">
                {/* Displaying the .webp icon using <img> tag */}
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-10 h-10"
                />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWeShine;

