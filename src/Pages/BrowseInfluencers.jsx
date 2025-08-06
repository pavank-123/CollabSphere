
import React from "react";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import { FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

export default function BrowseInfluencers() {
  // Mock influencer data
  const influencers = [
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      verified: true,
      niche: ["Fashion", "Lifestyle"],
      followers: "250K",
      engagement: "5.2%",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      platforms: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        twitter: "https://twitter.com",
      },
    },
    {
      name: "Arjun Verma",
      location: "Delhi, India",
      verified: false,
      niche: ["Tech", "Gadgets"],
      followers: "180K",
      engagement: "4.8%",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      platforms: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
      },
    },
    {
      name: "Sneha Kapoor",
      location: "Bangalore, India",
      verified: true,
      niche: ["Fitness", "Wellness"],
      followers: "300K",
      engagement: "6.1%",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      platforms: {
        instagram: "https://instagram.com",
        twitter: "https://twitter.com",
      },
    },
    {
      name: "Rohan Mehta",
      location: "Hyderabad, India",
      verified: false,
      niche: ["Travel", "Photography"],
      followers: "120K",
      engagement: "5.5%",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      platforms: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        twitter: "https://twitter.com",
      },
    },
  ];

  return (
    <div className="p-6 animate-fadeIn">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Browse Influencers</h1>

      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search influencers..."
          className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select className="border border-gray-300 rounded px-4 py-2">
          <option>All Niches</option>
          <option>Fashion</option>
          <option>Tech</option>
          <option>Fitness</option>
          <option>Travel</option>
        </select>
        <select className="border border-gray-300 rounded px-4 py-2">
          <option>All Locations</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
        </select>
      </div>

      {/* Influencer Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {influencers.map((inf, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* Image */}
            <img
              src={inf.image}
              alt={inf.name}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{inf.name}</h2>
                {inf.verified && (
                  <CheckBadgeIcon className="h-5 w-5 text-blue-500" />
                )}
              </div>
              <p className="text-gray-500 text-sm">{inf.location}</p>

              {/* Niche Tags */}
              <div className="mt-2 flex flex-wrap gap-2">
                {inf.niche.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-3 flex justify-between text-sm text-gray-600">
                <span>Followers: {inf.followers}</span>
                <span>Eng: {inf.engagement}</span>
              </div>

              {/* Platforms */}
              <div className="flex gap-3 mt-3 text-lg">
                {inf.platforms.instagram && (
                  <a
                    href={inf.platforms.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-500 hover:text-pink-600 transition"
                  >
                    <FaInstagram />
                  </a>
                )}
                {inf.platforms.youtube && (
                  <a
                    href={inf.platforms.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-500 hover:text-red-600 transition"
                  >
                    <FaYoutube />
                  </a>
                )}
                {inf.platforms.twitter && (
                  <a
                    href={inf.platforms.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-500 hover:text-sky-600 transition"
                  >
                    <FaTwitter />
                  </a>
                )}
              </div>

              {/* Buttons */}
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600 transition">
                  View Profile
                </button>
                <button className="flex-1 bg-green-500 text-white py-1 rounded hover:bg-green-600 transition">
                  Invite
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
