import React from 'react';
import brandLogo from '../assets/mayakappor.jpeg'; // replace with your actual image path

const CampaignDetailsModal = () => {
  const campaign = {
    brandLogo: brandLogo,
    brandName: "TechNova",
    campaignTitle: "Looking for Influencers",
    campaignGoal: "Promote the new AI-powered gadget to a wider tech-savvy audience.",
    budget: "₹20,000 – ₹50,000",
    paymentOffer: "₹5,000 per post",
    deadline: "August 15, 2025",
    deliverables: "2 Instagram Reels, 1 Story, and 1 YouTube Short",
    targetAudience: "Tech enthusiasts aged 20-35 in metro cities",
    applicationInstructions: "Send your media kit and profile link to campaigns@technova.com",
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-10 mb-10 border border-gray-200">
      {/* Brand Info */}
      <div className="flex items-center mb-6">
        <img
          src={campaign.brandLogo}
          alt={campaign.brandName}
          className="w-16 h-16 object-cover rounded-full mr-4 border border-gray-300"
        />
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{campaign.brandName}</h2>
          <p className="text-sm text-gray-500">{campaign.campaignTitle}</p>
        </div>
      </div>

      {/* Campaign Info */}
      <div className="space-y-3 text-gray-700 text-[15px]">
        <p><span className="font-semibold">🎯 Campaign Goal:</span> {campaign.campaignGoal}</p>
        <p><span className="font-semibold">💰 Budget:</span> {campaign.budget}</p>
        <p><span className="font-semibold">📦 Payment Offer:</span> {campaign.paymentOffer}</p>
        <p><span className="font-semibold">⏳ Deadline:</span> {campaign.deadline}</p>
        <p><span className="font-semibold">✅ Deliverables:</span> {campaign.deliverables}</p>
        <p><span className="font-semibold">👥 Target Audience:</span> {campaign.targetAudience}</p>
        <p><span className="font-semibold">📜 Application Instructions:</span> {campaign.applicationInstructions}</p>
      </div>

      {/* Apply Now Button */}
      <div className="mt-6">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default CampaignDetailsModal;
