
import React, { useState } from "react";

export default function PostCampaign() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    audience: "",
    industry: "",
    budget: "",
    startDate: "",
    endDate: "",
    deliverables: [],
    platforms: [],
    location: "",
    followers: "",
    engagementRate: "",
    niche: "",
    cta: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked
          ? [...prev[name], value]
          : prev[name].filter((v) => v !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Campaign posted successfully (mock)!\n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Post a New Campaign</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campaign Name & Description */}
        <div>
          <label className="block font-medium">Campaign Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 mt-1"
            placeholder="Enter campaign name"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 mt-1"
            placeholder="Describe your campaign"
            rows="4"
            required
          />
        </div>

        {/* Target Audience & Industry */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Target Audience</label>
            <input
              type="text"
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
              placeholder="e.g. Young adults, tech enthusiasts"
            />
          </div>
          <div>
            <label className="block font-medium">Industry/Niche</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
              placeholder="e.g. Fashion, Technology"
            />
          </div>
        </div>

        {/* Budget & Dates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-medium">Budget ($)</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="block font-medium">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="block font-medium">End Date</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>
        </div>

        {/* Deliverables */}
        <div>
          <label className="block font-medium mb-1">Deliverables</label>
          <div className="flex flex-wrap gap-4">
            {['Instagram Post', 'YouTube Video', 'Blog Article'].map((item) => (
              <label key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="deliverables"
                  value={item}
                  checked={formData.deliverables.includes(item)}
                  onChange={handleChange}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Platforms */}
        <div>
          <label className="block font-medium mb-1">Platforms</label>
          <div className="flex flex-wrap gap-4">
            {['Instagram', 'YouTube', 'TikTok', 'Twitter'].map((item) => (
              <label key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="platforms"
                  value={item}
                  checked={formData.platforms.includes(item)}
                  onChange={handleChange}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Influencer Criteria */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="block font-medium">Follower Range</label>
            <input
              type="text"
              name="followers"
              value={formData.followers}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
              placeholder="e.g. 10k - 50k"
            />
          </div>
          <div>
            <label className="block font-medium">Engagement Rate (%)</label>
            <input
              type="number"
              name="engagementRate"
              value={formData.engagementRate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
            />
          </div>
        </div>

        {/* Niche Tags */}
        <div>
          <label className="block font-medium">Niche Tags</label>
          <input
            type="text"
            name="niche"
            value={formData.niche}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 mt-1"
            placeholder="e.g. Fashion, Tech, Fitness"
          />
        </div>

        {/* Call to Action */}
        <div>
          <label className="block font-medium">Call to Action</label>
          <input
            type="text"
            name="cta"
            value={formData.cta}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 mt-1"
            placeholder="e.g. Apply now, Submit proposal"
          />
        </div>

        {/* Submit Button */}
        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Submit Campaign
          </button>
        </div>
      </form>
    </div>
  );
}
