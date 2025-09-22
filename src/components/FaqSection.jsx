import React, { useState } from 'react';

// Importing Question Mark Icon from React Icons (Font Awesome)
import { FaQuestionCircle } from 'react-icons/fa';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "How does the platform ensure data accuracy?",
      answer: "Our system uses advanced AI verification and triple-checks every data point to guarantee accuracy, ensuring reliable and verified information."
    },
    {
      question: "Can I integrate this platform with other tools?",
      answer: "Yes, our platform offers seamless integrations with a variety of popular tools and services. You can integrate with ease."
    },
    {
      question: "How long does it take to get started?",
      answer: "Getting started is quick and easy. On average, it takes just a few minutes to set up your account and start using the platform."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We offer 24/7 customer support through chat, email, and phone. Our team is ready to assist you with any questions or issues."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We follow industry-leading security practices to ensure your data is safe, encrypted, and protected."
    }
  ];

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="max-w-4xl mx-auto p-6 m-10" id="faq">
      {/* FAQ Header with Question Mark Icon */}
      <div className="flex gap-1 items-center justify-center mb-4">
        <FaQuestionCircle className="w-4 h-4" />
        <h2 className="text-1xl font-semibold text-center">FAQS</h2>
      </div>
      
      <h3 className="text-3xl font-semibold text-center mb-4">Got a quick question?</h3>
      {/* FAQ Description */}
      <p className="text-center mb-8">
        We're here to help you make the right decision. Explore our frequently asked questions and find answers below.
      </p>
      
      {/* FAQ List */}
      <div className="space-y-4">
        {faqData.map((faq, index) => (
          <div key={index} className="bg-white shadow-md rounded-md overflow-hidden">
            <button
              className="w-full text-left font-medium text-black flex justify-between items-center p-4"
              onClick={() => toggleAnswer(index)}
            >
              <span>{faq.question}</span>
              <span className="text-xl">{activeIndex === index ? '-' : '+'}</span>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                activeIndex === index ? 'max-h-[1000px] p-4' : 'max-h-0'
              }`}
            >
              {activeIndex === index && (
                <p className="text-black mt-2">{faq.answer}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
