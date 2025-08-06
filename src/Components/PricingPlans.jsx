// import React from 'react';

// const plans = [
//   {
//     title: 'Free Plan',
//     price: '₹0',
//     description: 'Perfect to explore campaigns and build your profile.',
//     features: [
//       'Basic Profile Setup',
//       'Access to Campaign Marketplace',
//       'Limited Messages',
//     ],
//     recommended: false,
//   },
//   {
//     title: 'Subscription Plan',
//     price: '₹499 / month',
//     description: 'Best for influencers & brands looking for growth tools.',
//     features: [
//       'Advanced Search & Filters',
//       'Unlimited Messaging',
//       'Analytics Dashboard',
//       'Verified Badge',
//     ],
//     recommended: true,
//   },
//   {
//     title: 'Commission-Based Plan',
//     price: 'Free to Join',
//     description: 'Pay a small % only when you earn from a campaign.',
//     features: [
//       'Zero Monthly Fees',
//       'Unlimited Campaign Access',
//       'Platform Commission on Earnings',
//     ],
//     recommended: false,
//   },
//   {
//     title: 'Add-ons',
//     price: '₹199+',
//     description: 'Buy extra features as needed anytime.',
//     features: [
//       'Profile Boosting',
//       'Premium Placement',
//       'Custom Campaign Promotion',
//     ],
//     recommended: false,
//   },
// ];

// const PricingPlans = () => {
//   return (
//     <section className="bg-gray-100 py-16 px-4 sm:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         <h2 className="text-3xl font-bold text-gray-800 mb-4">💰 Choose Your Plan</h2>
//         <p className="text-gray-600 mb-12">Flexible pricing options for influencers, brands, and businesses of all sizes.</p>

//         <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className={`relative bg-white rounded-2xl shadow-lg p-6 transition-transform transform hover:scale-105 duration-300 ${
//                 plan.recommended ? 'border-2 border-indigo-500' : ''
//               }`}
//             >
//               {plan.recommended && (
//                 <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
//                   Most Popular
//                 </div>
//               )}
//               <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.title}</h3>
//               <p className="text-indigo-600 text-2xl font-semibold mb-4">{plan.price}</p>
//               <p className="text-gray-600 mb-4">{plan.description}</p>
//               <ul className="text-left space-y-2 mb-6">
//                 {plan.features.map((feature, i) => (
//                   <li key={i} className="text-gray-700 flex items-center">
//                     <span className="text-green-500 mr-2">✔</span>
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition duration-300">
//                 {plan.recommended ? 'Start Free Trial' : 'Choose Plan'}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingPlans;


// import React from "react";

// const plans = [
//   {
//     name: "Free Plan",
//     price: "₹0/month",
//     advantages: [
//       "Basic profile setup",
//       "Access to campaign marketplace",
//       "Limited messaging access",
//     ],
//     disadvantages: [
//       "No visibility boost",
//       "Cannot apply to premium campaigns",
//       "No analytics or insights",
//     ],
//     highlighted: false,
//   },
//   {
//     name: "Subscription Plan",
//     price: "₹499/month",
//     advantages: [
//       "Full access to all campaigns",
//       "Advanced filters & search",
//       "Analytics dashboard + verified badge",
//       "Unlimited messaging",
//     ],
//     disadvantages: [
//       "Monthly cost of ₹499",
//       "No refund for unused days",
//       "No earnings-based commission refund",
//     ],
//     highlighted: true, // Most popular
//   },
//   {
//     name: "Commission-Based Plan",
//     price: "₹0 upfront",
//     advantages: [
//       "Free to join",
//       "Pay only when you earn",
//       "Full access to campaigns",
//     ],
//     disadvantages: [
//       "Commission cut from each deal (10–15%)",
//       "No priority listing",
//       "Limited access to data insights",
//     ],
//     highlighted: false,
//   },
//   {
//     name: "Add-ons",
//     price: "Custom",
//     advantages: [
//       "Pay-as-you-go model",
//       "Boost visibility or feature profile",
//     ],
//     disadvantages: [
//       "Extra costs can add up quickly",
//       "Temporary visibility only",
//       "No guaranteed ROI",
//     ],
//     highlighted: false,
//   },
// ];

// const PricingPlans = () => {
//   return (
//     <section className="bg-gray-50 py-12">
//       <div className="max-w-7xl mx-auto px-4">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
//           💼 Pricing Plans
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className={`rounded-2xl border border-gray-200 p-6 shadow-md transition-transform duration-300 hover:-translate-y-2 ${
//                 plan.highlighted
//                   ? "bg-white border-2 border-blue-500 shadow-lg"
//                   : "bg-white"
//               }`}
//             >
//               {plan.highlighted && (
//                 <div className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full w-fit mb-2">
//                   Most Popular
//                 </div>
//               )}
//               <h3 className="text-xl font-semibold text-gray-800 mb-1">{plan.name}</h3>
//               <p className="text-lg text-blue-600 font-bold mb-4">{plan.price}</p>

//               <div className="mb-4">
//                 <h4 className="font-semibold text-gray-700 mb-1">Advantages:</h4>
//                 <ul className="list-disc list-inside text-green-600 text-sm space-y-1">
//                   {plan.advantages.map((adv, i) => (
//                     <li key={i}>{adv}</li>
//                   ))}
//                 </ul>
//               </div>

//               <div>
//                 <h4 className="font-semibold text-gray-700 mb-1">Disadvantages:</h4>
//                 <ul className="list-disc list-inside text-red-500 text-sm space-y-1">
//                   {plan.disadvantages.map((dis, i) => (
//                     <li key={i}>{dis}</li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingPlans;




import React from "react";

const plans = [
  {
    name: "Free Plan",
    price: "₹0/month",
    positives: [
      "Basic profile setup",
      "Access to campaign marketplace",
      "Limited messaging access",
    ],
    negatives: [
      "No visibility boost",
      "Cannot apply to premium campaigns",
      "No analytics or insights",
    ],
    highlighted: false,
  },
  {
    name: "Subscription Plan",
    price: "₹499/month",
    positives: [
      "Full access to all campaigns",
      "Advanced filters & search",
      "Analytics dashboard + verified badge",
      "Unlimited messaging",
    ],
    negatives: [
      "Monthly cost of ₹499",
      "No refund for unused days",
      "No earnings-based commission refund",
    ],
    highlighted: true,
  },
  {
    name: "Commission-Based Plan",
    price: "₹0 upfront",
    positives: [
      "Free to join",
      "Pay only when you earn",
      "Full access to campaigns",
    ],
    negatives: [
      "Commission cut from each deal (10–15%)",
      "No priority listing",
      "Limited access to data insights",
    ],
    highlighted: false,
  },
  {
    name: "Add-ons",
    price: "Custom",
    positives: [
      "Pay-as-you-go model",
      "Boost visibility or feature profile",
    ],
    negatives: [
      "Extra costs can add up quickly",
      "Temporary visibility only",
      "No guaranteed ROI",
    ],
    highlighted: false,
  },
];

const PricingPlans = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">
          💼 Pricing Plans
        </h2>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-300 hover:-translate-y-2 shadow-md ${
                plan.highlighted
                  ? "border-blue-500 shadow-blue-300 bg-white"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.highlighted && (
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-600 text-white rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-lg font-bold text-blue-600 mb-4">
                  {plan.price}
                </p>

                <ul className="text-sm space-y-2 mb-6">
                  {plan.positives.map((point, i) => (
                    <li key={i} className="text-green-600 flex">
                      <span className="mr-2">✔️</span> {point}
                    </li>
                  ))}
                  {plan.negatives.map((point, i) => (
                    <li key={i} className="text-red-500 flex">
                      <span className="mr-2">❌</span> {point}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="mt-auto w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition duration-200">
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
