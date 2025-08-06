
import React from 'react';
//import { FaCheckCircle, FaBullhorn, FaLock } from "react-icons/fa";
//import { FaShieldAlt, FaMoneyCheckAlt, FaClock, FaBalanceScale } from 'react-icons/fa';
//import { FaComments, FaPaperclip, FaTasks, FaSyncAlt } from 'react-icons/fa'
//import { FaUniversity, FaCreditCard, FaMobileAlt, FaWallet } from 'react-icons/fa';


import { motion } from 'framer-motion';


import { FaCheckCircle, FaComments, FaTasks, FaCalendarAlt, FaBell, FaFileUpload, FaLock, FaVideo } from 'react-icons/fa';
import { MdWorkspaces } from 'react-icons/md';

import { FaPaypal, FaStripe, FaUniversity, FaCreditCard } from 'react-icons/fa';
import { SiRazorpay, SiWise } from 'react-icons/si';
import InfluencerProfile from '../Pages/InfluencerProfile';

import { useNavigate } from 'react-router-dom';




const FeaturesOverview = () => {
  const navigate =useNavigate();

const influencers = [
  {
    name: 'Aanya Sharma',
    category: 'Fashion',
    followers: '120K',
    bio: 'Style icon sharing fashion tips, outfit inspo & more.',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    badge: 'Pro Expert',
  },
  {
    name: 'Rohan Desai',
    category: 'Fitness',
    followers: '85K',
    bio: 'Fitness trainer, diet planner, and workout coach.',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    badge: 'Elite',
  },
  {
    name: 'Meera Kapoor',
    category: 'Beauty',
    followers: '95K',
    bio: 'Skincare lover. Sharing honest reviews & routines.',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    badge: 'Master',
  },
  {
    name: 'Arjun Mehta',
    category: 'Travel',
    followers: '140K',
    bio: 'Globetrotter capturing the world one trip at a time.',
    image: 'https://randomuser.me/api/portraits/men/51.jpg',
    badge: 'Pro Expert',
  },
];

const badgeColors = {
  'Pro Expert': 'bg-blue-100 text-blue-700',
  'Elite': 'bg-green-100 text-green-700',
  'Master': 'bg-purple-100 text-purple-700',
};



const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', bounce: 0.3 } },
};



const campaigns = [
  {
    title: 'Summer Collection Promo',
    brand: 'FashionFiesta',
    budget: '₹15,000 - ₹25,000',
    platforms: ['Instagram', 'YouTube'],
    description: 'Promote our new summer wear collection through a creative reel or short video. Open to fashion and lifestyle influencers.',
  },
  {
    title: 'Fitness Challenge Collab',
    brand: 'FitFuel',
    budget: '₹10,000 - ₹20,000',
    platforms: ['YouTube', 'Instagram'],
    description: 'Join our #FitIn30 challenge and share your daily fitness journey. Ideal for health/fitness creators.',
  },
  {
    title: 'Tech Product Launch',
    brand: 'NextGadget',
    budget: '₹20,000 - ₹35,000',
    platforms: ['Instagram', 'Twitter'],
    description: 'Review and promote our upcoming smart device in an unboxing + first impressions format.',
  },
  {
    title: 'Beauty Box Unboxing',
    brand: 'GlowBox',
    budget: '₹8,000 - ₹15,000',
    platforms: ['YouTube', 'Instagram'],
    description: 'Unbox our latest beauty box and share your honest review with your audience.',
  },

{
  title: 'Monsoon Travel Diaries',
  brand: 'WanderTrek',
  budget: '₹18,000 - ₹30,000',
  platforms: ['Instagram', 'YouTube'],
  description: 'Capture and share your monsoon travel experiences using our travel gear. Best for travel influencers and vloggers.',
},
{
  title: 'Back to School Essentials',
  brand: 'EduSmart',
  budget: '₹12,000 - ₹22,000',
  platforms: ['Instagram', 'YouTube'],
  description: 'Promote our student bundles with stationery, gadgets, and planners. Ideal for student and productivity content creators.',
},


];









  const gateways = [
    { name: 'UPI', icon: <FaCreditCard className="text-[#4caf50]" /> }, // Generic for UPI
    { name: 'Razorpay', icon: <SiRazorpay className="text-[#0f5af2]" /> },
    { name: 'PayPal', icon: <FaPaypal className="text-[#003087]" /> },
    { name: 'Stripe', icon: <FaStripe className="text-[#635bff]" /> },
    { name: 'Bank Transfer', icon: <FaUniversity className="text-[#607d8b]" /> },
    { name: 'Wise', icon: <SiWise className="text-[#2f8fd3]" /> },
  ];




  const tools = [
  {
    title: 'Real-Time Chat',
    icon: <FaComments className="text-blue-500" />,
    description: 'Instant messaging between brands and influencers.'
  },
  {
    title: 'Task Checklist',
    icon: <FaTasks className="text-green-500" />,
    description: 'Assign and track campaign deliverables.'
  },
  {
    title: 'Collaboration Calendar',
    icon: <FaCalendarAlt className="text-purple-500" />,
    description: 'Plan and view campaign schedules together.'
  },
  {
    title: 'Notifications',
    icon: <FaBell className="text-yellow-500" />,
    description: 'Smart alerts for tasks, messages, and updates.'
  },
  {
    title: 'File Sharing',
    icon: <FaFileUpload className="text-pink-500" />,
    description: 'Easily share briefs, media, and contracts.'
  },
  {
    title: 'Secure Communication',
    icon: <FaLock className="text-gray-600" />,
    description: 'End-to-end encrypted messaging for privacy.'
  },
  {
    title: 'Shared Workspace',
    icon: <MdWorkspaces className="text-indigo-600" />,
    description: 'Central hub for campaign files and chats.'
  },
  {
    title: 'Voice/Video Call',
    icon: <FaVideo className="text-red-500" />,
    description: 'Integrate live meetings through Zoom or Meet.'
  }
];



  return (
    <>
<section className="bg-white py-16 px-6 md:px-20">
     



      

<motion.section
      className="bg-white py-16 px-6 md:px-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      onClick={()=>{navigate("/InfluencerProfile")}}
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Verified Influencer Profiles
      </motion.h2>

      <motion.p
        className="text-gray-600 text-center mb-12 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Browse verified influencer profiles you can trust. Collaborate with top creators in your industry.
      </motion.p>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        variants={containerVariants}
      >
        {influencers.map((influencer, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 rounded-2xl shadow-md p-4 cursor-pointer transition-all duration-300 ease-in-out hover:shadow-xl hover:border-blue-400 border border-transparent"
            variants={cardVariants}
            whileHover={{ scale: 1.07, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={influencer.image}
                alt={influencer.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-300"
              />
              <div
                className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeColors[influencer.badge]}`}
              >
                {influencer.badge}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-semibold">{influencer.name}</h3>
                <FaCheckCircle className="text-blue-500" title="Verified" />
              </div>
              <p className="text-sm text-gray-500 mb-1">
                {influencer.category} • {influencer.followers} followers
              </p>
              <p className="text-sm text-gray-600">{influencer.bio}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>

    
    </section>


    <section className="bg-gray-50 py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Campaign Marketplace
      </h2>
      <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
        Explore active brand campaigns and find the right fit to collaborate and monetize your content.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {campaigns.map((campaign, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-1 text-indigo-700">{campaign.title}</h3>
            <p className="text-sm text-gray-600 mb-2 font-medium">by {campaign.brand}</p>
            <p className="text-sm text-gray-800 mb-3">{campaign.description}</p>
            <p className="text-sm mb-2 text-gray-700">
              <strong>Budget:</strong> {campaign.budget}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {campaign.platforms.map((platform, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full"
                >
                  {platform}
                </span>
              ))}
            </div>
            <button className="mt-auto bg-indigo-600 text-white text-sm px-4 py-2 rounded-full hover:bg-indigo-700 transition"
            onClick={()=>{navigate("/campaign")}}>
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </section>


    



     <div className=" p-10 mt-12 max-w-6xl mx-auto text-lg">
  <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">
   💳 Payment Options
  </h2>

  <p className="text-gray-700 text-center mb-10">
    We support secure transactions using trusted payment gateways:
  </p>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-8">
    {gateways.map((gateway, index) => (
      <div
        key={index}
        className="flex flex-col items-center justify-center border rounded-xl p-6 hover:shadow-xl transition-transform transform hover:scale-105 bg-gray-50"
      >
        <div className="text-6xl mb-4 text-blue-600">{gateway.icon}</div>
        <span className="text-base font-semibold text-gray-800">{gateway.name}</span>
      </div>
    ))}
  </div>
</div> 



    <section className="max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Chat & Collaboration Tools
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.title}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="text-4xl mb-4 animate-bounce-slow">{tool.icon}</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">{tool.title}</h3>
            <p className="text-sm text-gray-500">{tool.description}</p>
          </div>
        ))}
      </div>
    </section>

    
    
    </>
    
  );
};

export default FeaturesOverview;
