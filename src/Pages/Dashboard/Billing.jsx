
import React from "react";

export default function Billing() {
  // Mock KPI data
  const kpis = [
    { label: "Total Spent", value: "$12,450" },
    { label: "Active Subscriptions", value: 3 },
    { label: "Upcoming Payment", value: "$299" },
    { label: "Pending Invoices", value: 2 },
  ];

  // Mock payment history data
  const paymentHistory = [
    { date: "2025-07-20", description: "Premium Subscription", method: "Visa **** 4242", amount: "$299", status: "Paid" },
    { date: "2025-07-10", description: "Campaign: Summer Sale", method: "PayPal", amount: "$500", status: "Paid" },
    { date: "2025-06-25", description: "Standard Subscription", method: "Visa **** 1111", amount: "$199", status: "Pending" },
    { date: "2025-06-15", description: "Campaign: Tech Launch", method: "Mastercard **** 8888", amount: "$800", status: "Failed" },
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

      {/* Payment History Table */}
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-lg font-semibold mb-4">Payment History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2">Payment Method</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{payment.date}</td>
                  <td className="px-4 py-2 font-medium text-gray-800">{payment.description}</td>
                  <td className="px-4 py-2">{payment.method}</td>
                  <td className="px-4 py-2">{payment.amount}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-800"
                          : payment.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {payment.status}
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
