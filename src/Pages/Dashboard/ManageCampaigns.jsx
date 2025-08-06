
import React, { useState } from "react";

export default function ManageCampaigns() {
  const initialCampaigns = [
    {
      id: 1,
      name: "Summer Fashion Sale",
      status: "Active",
      startDate: "2025-07-01",
      endDate: "2025-07-15",
      applications: 35,
    },
    {
      id: 2,
      name: "Tech Gadget Launch",
      status: "Pending",
      startDate: "2025-08-10",
      endDate: "2025-08-25",
      applications: 20,
    },
    {
      id: 3,
      name: "Fitness Challenge",
      status: "Closed",
      startDate: "2025-06-01",
      endDate: "2025-06-30",
      applications: 50,
    },
    {
      id: 4,
      name: "Travel Vlog Contest",
      status: "Active",
      startDate: "2025-08-05",
      endDate: "2025-08-20",
      applications: 42,
    },
  ];

  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [viewModal, setViewModal] = useState(null); // campaign object
  const [editModal, setEditModal] = useState(null); // campaign object

  const handleStatusChange = (id, newStatus) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  const handleEditSave = () => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === editModal.id ? editModal : c))
    );
    setEditModal(null);
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 animate-fadeIn">
      <h1 className="text-2xl font-bold mb-6">Manage Campaigns</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search campaigns..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Campaign Name</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Start Date</th>
              <th className="px-4 py-2">End Date</th>
              <th className="px-4 py-2">Applications</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCampaigns.length > 0 ? (
              filteredCampaigns.map((campaign) => (
                <tr
                  key={campaign.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 font-medium">{campaign.name}</td>
                  <td className="px-4 py-2">
                    <select
                      value={campaign.status}
                      onChange={(e) =>
                        handleStatusChange(campaign.id, e.target.value)
                      }
                      className={`px-2 py-1 rounded text-sm focus:outline-none ${
                        campaign.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : campaign.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-4 py-2">{campaign.startDate}</td>
                  <td className="px-4 py-2">{campaign.endDate}</td>
                  <td className="px-4 py-2">{campaign.applications}</td>
                  <td className="px-4 py-2 text-right space-x-2">
                    <button
                      onClick={() => setViewModal(campaign)}
                      className="text-blue-500 hover:underline"
                    >
                      View
                    </button>
                    <button
                      onClick={() => setEditModal({ ...campaign })}
                      className="text-yellow-500 hover:underline"
                    >
                      Edit
                    </button>
                    <button className="text-red-500 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-4 py-4 text-center text-gray-500">
                  No campaigns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {viewModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 animate-fadeIn">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Campaign Details</h2>
            <p><strong>Name:</strong> {viewModal.name}</p>
            <p><strong>Status:</strong> {viewModal.status}</p>
            <p><strong>Start Date:</strong> {viewModal.startDate}</p>
            <p><strong>End Date:</strong> {viewModal.endDate}</p>
            <p><strong>Applications:</strong> {viewModal.applications}</p>
            <div className="mt-6 text-right">
              <button
                onClick={() => setViewModal(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 animate-fadeIn">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Campaign</h2>
            <div className="space-y-3">
              <input
                type="text"
                value={editModal.name}
                onChange={(e) =>
                  setEditModal((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full border px-3 py-2 rounded"
              />
              <select
                value={editModal.status}
                onChange={(e) =>
                  setEditModal((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full border px-3 py-2 rounded"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Closed">Closed</option>
              </select>
              <input
                type="date"
                value={editModal.startDate}
                onChange={(e) =>
                  setEditModal((prev) => ({
                    ...prev,
                    startDate: e.target.value,
                  }))
                }
                className="w-full border px-3 py-2 rounded"
              />
              <input
                type="date"
                value={editModal.endDate}
                onChange={(e) =>
                  setEditModal((prev) => ({
                    ...prev,
                    endDate: e.target.value,
                  }))
                }
                className="w-full border px-3 py-2 rounded"
              />
              <input
                type="number"
                value={editModal.applications}
                onChange={(e) =>
                  setEditModal((prev) => ({
                    ...prev,
                    applications: e.target.value,
                  }))
                }
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setEditModal(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSave}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
