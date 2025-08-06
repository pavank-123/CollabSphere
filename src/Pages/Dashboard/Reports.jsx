
// import React from "react";
// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
//   ComposedChart,
// } from "recharts";

// export default function Reports() {
//   // Mock KPI data
//   const kpis = [
//     { label: "Total Campaigns", value: 24 },
//     { label: "Total Engagements", value: "128K" },
//     { label: "Avg. Conversion Rate", value: "5.6%" },
//     { label: "Total Applications", value: 324 },
//   ];

//   // Mock chart data
//   const data = [
//     { month: "Jan", engagement: 4000, conversions: 2400 },
//     { month: "Feb", engagement: 3000, conversions: 1398 },
//     { month: "Mar", engagement: 2000, conversions: 9800 },
//     { month: "Apr", engagement: 2780, conversions: 3908 },
//     { month: "May", engagement: 1890, conversions: 4800 },
//     { month: "Jun", engagement: 2390, conversions: 3800 },
//     { month: "Jul", engagement: 3490, conversions: 4300 },
//   ];

//   return (
//     <div className="p-6 space-y-6">
//       {/* KPI Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {kpis.map((kpi, idx) => (
//           <div
//             key={idx}
//             className="bg-white shadow rounded-lg p-5 hover:shadow-lg transition duration-300"
//           >
//             <p className="text-gray-500 text-sm">{kpi.label}</p>
//             <p className="text-2xl font-semibold mt-1">{kpi.value}</p>
//           </div>
//         ))}
//       </div>

//       {/* Combined Line + Bar Chart */}
//       <div className="bg-white shadow rounded-lg p-5">
//         <h2 className="text-lg font-semibold mb-4">Engagement vs Conversions</h2>
//         <ResponsiveContainer width="100%" height={300}>
//           <ComposedChart data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Bar dataKey="engagement" fill="#3B82F6" barSize={40} radius={[4, 4, 0, 0]} />
//             <Line type="monotone" dataKey="conversions" stroke="#F97316" strokeWidth={3} />
//           </ComposedChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }



import React from "react";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
  ComposedChart,
} from "recharts";

export default function Reports() {
  // Mock KPI data
  const kpis = [
    { label: "Total Campaigns", value: 24 },
    { label: "Total Engagements", value: "128K" },
    { label: "Avg. Conversion Rate", value: "5.6%" },
    { label: "Total Applications", value: 324 },
  ];

  // Mock chart data
  const data = [
    { month: "Jan", engagement: 4000, conversions: 2400 },
    { month: "Feb", engagement: 3000, conversions: 1398 },
    { month: "Mar", engagement: 2000, conversions: 9800 },
    { month: "Apr", engagement: 2780, conversions: 3908 },
    { month: "May", engagement: 1890, conversions: 4800 },
    { month: "Jun", engagement: 2390, conversions: 3800 },
    { month: "Jul", engagement: 3490, conversions: 4300 },
  ];

  // Mock campaign performance table data
  const campaignPerformance = [
    { name: "Summer Sale", engagements: 12000, conversions: 800, rate: "6.7%", status: "Active" },
    { name: "Tech Launch", engagements: 8500, conversions: 540, rate: "6.3%", status: "Closed" },
    { name: "Fitness Challenge", engagements: 15000, conversions: 950, rate: "6.3%", status: "Active" },
    { name: "Holiday Giveaway", engagements: 7000, conversions: 300, rate: "4.2%", status: "Pending" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white shadow rounded-lg p-5 hover:shadow-lg transition duration-300"
          >
            <p className="text-gray-500 text-sm">{kpi.label}</p>
            <p className="text-2xl font-semibold mt-1">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Combined Line + Bar Chart */}
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-lg font-semibold mb-4">Engagement vs Conversions</h2>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="engagement" fill="#3B82F6" barSize={40} radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="conversions" stroke="#F97316" strokeWidth={3} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Campaign Performance Table */}
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-lg font-semibold mb-4">Campaign Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Campaign Name</th>
                <th className="px-4 py-2">Engagements</th>
                <th className="px-4 py-2">Conversions</th>
                <th className="px-4 py-2">Conversion Rate</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {campaignPerformance.map((campaign, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium text-gray-800">{campaign.name}</td>
                  <td className="px-4 py-2">{campaign.engagements}</td>
                  <td className="px-4 py-2">{campaign.conversions}</td>
                  <td className="px-4 py-2">{campaign.rate}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        campaign.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : campaign.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {campaign.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
