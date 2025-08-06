import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const faqs = [
  {
    question: 'How do I sign up for CollabSphere?',
    answer: 'Simply click on the Sign Up button and fill out your details. No credit card is required.',
  },
  {
    question: 'Is CollabSphere free to use?',
    answer: 'Yes! Basic features are free. We also offer premium plans with additional benefits.',
  },
  {
    question: 'Can I collaborate with users from other countries?',
    answer: 'Absolutely! CollabSphere is a global platform with users from all over the world.',
  },
  {
    question: 'How do I track my collaborations and deals?',
    answer: 'You can manage all deals and campaigns from your dashboard under "My Campaigns".',
  },
  {
    question: 'Can I edit my profile later?',
    answer: 'Yes, you can edit your profile details anytime from your dashboard under “Settings”.',
  },
  {
    question: 'How are payments handled on the platform?',
    answer: 'We use secure payment gateways like Razorpay, PayPal, and Stripe for safe transactions.',
  },
  
];


const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto mt-16 px-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">❓ Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md"
          >
            <button
              className="w-full flex justify-between items-center p-4 text-left"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-lg font-medium text-gray-700">{faq.question}</span>
              {openIndex === index ? (
                <FaChevronUp className="text-gray-500" />
              ) : (
                <FaChevronDown className="text-gray-500" />
              )}
            </button>
            {openIndex === index && (
              <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>



  );
};

export default Faqs;

// import React, { useState } from 'react';
// import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

// const faqs = [
//   {
//     question: 'How do I sign up for CollabSphere?',
//     answer: 'Simply click on the Sign Up button and fill out your details. No credit card is required.',
//   },
//   {
//     question: 'Is CollabSphere free to use?',
//     answer: 'Yes! Basic features are free. We also offer premium plans with additional benefits.',
//   },
//   {
//     question: 'Can I collaborate with users from other countries?',
//     answer: 'Absolutely! CollabSphere is a global platform with users from all over the world.',
//   },
//   {
//     question: 'How do I track my collaborations and deals?',
//     answer: 'You can manage all deals and campaigns from your dashboard under "My Campaigns".',
//   },
//   {
//     question: 'Can I edit my profile later?',
//     answer: 'Yes, you can edit your profile details anytime from your dashboard under “Settings”.',
//   },
//   {
//     question: 'How are payments handled on the platform?',
//     answer: 'We use secure payment gateways like Razorpay, PayPal, and Stripe for safe transactions.',
//   },
// ];

// const Faqs = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const toggleFAQ = (index) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <div className="bg-white py-16 px-4 sm:px-6 lg:px-20 xl:px-36">
//       <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">❓ Frequently Asked Questions</h2>
//       <div className="space-y-6 max-w-5xl mx-auto">
//         {faqs.map((faq, index) => (
//           <div
//             key={index}
//             className="border border-gray-200 rounded-xl shadow hover:shadow-lg transition duration-300 bg-gray-50"
//           >
//             <button
//               onClick={() => toggleFAQ(index)}
//               className="w-full px-6 py-5 flex justify-between items-center text-left group"
//             >
//               <span className="text-lg sm:text-xl font-medium text-gray-800 group-hover:text-indigo-600 transition">
//                 {faq.question}
//               </span>
//               <span className="ml-4">
//                 {openIndex === index ? (
//                   <FaChevronUp className="text-indigo-500 transition-transform duration-300 rotate-180" />
//                 ) : (
//                   <FaChevronDown className="text-gray-500 group-hover:text-indigo-500 transition-transform duration-300" />
//                 )}
//               </span>
//             </button>
//             {openIndex === index && (
//               <div className="px-6 pb-6 text-gray-700 text-base leading-relaxed animate-fade-in">
//                 {faq.answer}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Faqs;

