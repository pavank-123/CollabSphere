
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaCheckCircle, FaStar } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';
import { HiOutlineBriefcase } from 'react-icons/hi';
import { MdMessage } from 'react-icons/md';
import { TbEdit } from 'react-icons/tb';

const InfluencerProfile = () => {
  const initialData = {
    name: 'Aanya Sharma',
    location: 'Mumbai, India',
    verified: true,
    bio: 'I’m a travel and lifestyle influencer creating immersive visual content. Passionate about exploring cultures and destinations.',
    niche: 'Travel, Lifestyle',
    profileImage: 'https://randomuser.me/api/portraits/women/79.jpg',
    pastCampaigns: [
      {
        brand: 'Nike',
        title: 'Roadtrip India',
        description: 'Promoted Nike gear during a 10-day adventure across Rajasthan.',
        image: 'https://cdn.runrepeat.com/storage/gallery/buying_guide_primary/17/17-best-nike-running-shoes-15275034-main.jpg'
      },
      {
        brand: 'Airbnb',
        title: 'Staycation Diaries',
        description: 'Explored weekend getaways with unique Airbnb properties.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNmx1B5F19_RhW61PYEr3LRbZ5gKAq3L5ROA&s'
      }
    ],
    testimonials: [
      {
        name: 'Brand A',
        rating: 5,
        comment: 'Delivered high-quality content on time. Engaging and creative!'
      },
      {
        name: 'Brand B',
        rating: 4,
        comment: 'Very professional to work with. Loved the results!'
      }
    ]
  };

  const [influencer, setInfluencer] = useState(initialData);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(initialData);
  const [previewImage, setPreviewImage] = useState(initialData.profileImage);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        profileImage: file
      }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    setInfluencer((prev) => ({
      ...formData,
      profileImage: previewImage
    }));
    setEditMode(false);
  };

  const handleCancel = () => {
    setFormData(influencer);
    setPreviewImage(influencer.profileImage);
    setEditMode(false);
  };

const socialLinks = [
  { platform: "Instagram", url: "https://instagram.com/username", icon: <i className="fab fa-instagram" /> },
  { platform: "YouTube", url: "https://youtube.com/username", icon: <i className="fab fa-youtube" /> },
  { platform: "Twitter", url: "https://twitter.com/username", icon: <i className="fab fa-twitter" /> },
  { platform: "LinkedIn", url: "https://linkedin.com/in/username", icon: <i className="fab fa-linkedin" /> },
];



  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <img
          src={previewImage}
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500"
        />
        <div className="flex-1 space-y-2">
          {editMode ? (
            <>
              <input type="text" name="name" value={formData.name} onChange={handleChange}
                className="text-2xl font-bold w-full border rounded px-2 py-1"
              />
              <input type="text" name="location" value={formData.location} onChange={handleChange}
                className="text-gray-600 border rounded px-2 py-1 w-full"
              />
              <textarea name="bio" rows={3} value={formData.bio} onChange={handleChange}
                className="w-full border rounded px-2 py-1 text-gray-700"
              />
              <input type="text" name="niche" value={formData.niche} onChange={handleChange}
                className="text-sm text-gray-500 w-full border rounded px-2 py-1"
              />
              <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm"
              />
              <div className="flex gap-4 mt-4">
                <button onClick={handleSave}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >Save
                </button>
                <button onClick={handleCancel}
                  className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-2xl font-bold">
                {influencer.name}
                {influencer.verified && (
                  <FaCheckCircle className="text-blue-500" title="Verified Influencer" />
                )}
              </div>
              <div className="text-gray-600 flex items-center gap-1">
                <FaMapMarkerAlt /> {influencer.location}
              </div>
              <p className="text-gray-700">{influencer.bio}</p>
              <p className="text-sm text-gray-500">🎯 Niche: {influencer.niche}</p>
              <div className="flex gap-4 mt-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  <MdMessage /> Message
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
                  <FiSend /> Request Collaboration
                </button>
                <button
                  onClick={() => setEditMode(true)}
                  className="text-sm flex items-center gap-1 underline text-blue-500"
                >
                  <TbEdit /> Edit Profile
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Past Campaigns */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <HiOutlineBriefcase className="text-blue-500" /> Past Collaborations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {influencer.pastCampaigns.map((campaign, index) => (
            <div key={index} className="border rounded-lg overflow-hidden shadow-md">
              <img src={campaign.image} alt={campaign.title} className="w-full h-20 object-cover" />
              <div className="p-2">
                <h3 className="text-lg font-semibold">{campaign.title}</h3>
                <p className="text-sm text-gray-500">Brand: {campaign.brand}</p>
                <p className="text-gray-700 mt-1">{campaign.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div>
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
          <FaStar className="text-yellow-400" /> Testimonials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {influencer.testimonials.map((review, index) => (
            <div key={index} className="bg-white p-2 border rounded-lg shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic">“{review.comment}”</p>
              <p className="text-sm text-gray-500 mt-2 text-right">— {review.name}</p>
            </div>
          ))}
        </div>
      </div> 


      <div className="mt-6 text-center ">
  <h3 className="text-lg font-semibold mb-1 text-gray-800">Follow-us</h3>
  <div className="flex justify-center items-center gap-4">
    {socialLinks.map((link, idx) => (
      <a
        key={idx}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-blue-600 transition duration-300 text-2xl"
      >
        {link.icon}
      </a>
    ))}
  </div>
</div>

    </div> 
  );
};

export default InfluencerProfile;
