
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiLogOut, FiMessageSquare, FiSettings, FiBarChart2, FiHome, FiUsers, FiPlusCircle } from 'react-icons/fi';


// const brandInfo = {
//   name: 'BrandOne',
//   logo: '../assets/logo1.', // Replace with real logo URL
//   totalCampaigns: 5,
//   activeCampaigns: 2,
//   pendingRequests: 3,
// };

// const BrandDashboard = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // Clear session and redirect
//     localStorage.removeItem('user');
//     navigate('/');
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
//         <h2 className="text-2xl font-bold mb-6">CollabSphere</h2>
//         <nav className="space-y-4">
//           <NavItem icon={<FiHome />} label="Dashboard" />
//           <NavItem icon={<FiPlusCircle />} label="Post Campaign" />
//           <NavItem icon={<FiBarChart2 />} label="Manage Campaigns" />
//           <NavItem icon={<FiUsers />} label="Influencer Requests" />
//           <NavItem icon={<FiMessageSquare />} label="Messages" />
//           <NavItem icon={<FiSettings />} label="Settings" />
//           <button
//             onClick={handleLogout}
//             className="flex items-center text-red-500 mt-8 hover:underline"
//           >
//             <FiLogOut className="mr-2" /> Logout
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         <header className="flex items-center justify-between mb-6">
//           <div className="flex items-center space-x-4">
//             <img
//               src={brandInfo.logo}
//               alt="Brand Logo"
//               className="w-16 h-16 rounded-full object-cover"
//             />
//             <div>
//               <h1 className="text-2xl font-bold">Welcome, {brandInfo.name}</h1>
//               <p className="text-sm text-gray-500">Here’s your dashboard overview</p>
//             </div>
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
//             + Post New Campaign
//           </button>
//         </header>

//         {/* Stats */}
//         <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
//           <StatCard title="Total Campaigns" value={brandInfo.totalCampaigns} />
//           <StatCard title="Active Campaigns" value={brandInfo.activeCampaigns} />
//           <StatCard title="Pending Requests" value={brandInfo.pendingRequests} />
//         </section>

//         {/* Recent Campaigns */}
//         <section>
//           <h2 className="text-xl font-semibold mb-4">Recent Campaigns</h2>
//           <div className="bg-white p-4 rounded shadow-sm">
//             <p className="text-gray-600">You haven’t posted any new campaigns recently.</p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// // --- Subcomponents ---

// const NavItem = ({ icon, label }) => (
//   <div className="flex items-center text-gray-700 hover:text-blue-600 cursor-pointer">
//     <span className="mr-2">{icon}</span>
//     {label}
//   </div>
// );

// const StatCard = ({ title, value }) => (
//   <div className="bg-white p-4 rounded shadow text-center">
//     <p className="text-gray-500">{title}</p>
//     <p className="text-2xl font-bold">{value}</p>
//   </div>
// );

// export default BrandDashboard;



// import React from 'react';
// import {
//   FiLogOut,
//   FiMessageSquare,
//   FiSettings,
//   FiBarChart2,
//   FiHome,
//   FiUsers,
//   FiPlusCircle,
// } from 'react-icons/fi';
// import { replace, useNavigate } from 'react-router-dom';



// const brandInfo = {
//   name: 'BrandOne',
//   logo: 'https://via.placeholder.com/80',
//   totalCampaigns: 5,
//   activeCampaigns: 2,
//   pendingRequests: 3,
// };

// const recommendedInfluencers = [
//   {
//     name: 'Aisha Khan',
//     location: 'Mumbai',
//     niche: 'Fashion',
//     profileImage: 'https://via.placeholder.com/100',
//   },
//   {
//     name: 'Rahul Sharma',
//     location: 'Delhi',
//     niche: 'Fitness',
//     profileImage: 'https://via.placeholder.com/100',
//   },
//   {
//     name: 'Meera Patel',
//     location: 'Bangalore',
//     niche: 'Tech',
//     profileImage: 'https://via.placeholder.com/100',
//   },
// ];

// const collaborationStatus = {
//   Applied: ['Aisha Khan', 'Meera Patel'],
//   Shortlisted: ['Rahul Sharma'],
//   Collaborating: [],
//   Completed: [],
// };

// const campaignMetrics = [
//   { label: 'Total Engagements', value: '12.4K' },
//   { label: 'Total Applications', value: 245 },
//   { label: 'Conversion Rate', value: '17%' },
//   { label: 'Avg Duration', value: '12 days' },
// ];

// const BrandDashboard = () => {
//   const navigate = useNavigate();
//   navigate({replace:true});

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/BrandDash');
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
//         <h2 className="text-2xl font-bold mb-6">CollabSphere</h2>
//         <nav className="space-y-4">
//           <NavItem icon={<FiHome />} label="Dashboard" />
//           <NavItem icon={<FiPlusCircle />} label="Post Campaign" />
//           <NavItem icon={<FiBarChart2 />} label="Manage Campaigns" />
//           <NavItem icon={<FiUsers />} label="Influencer Requests" />
//           <NavItem icon={<FiMessageSquare />} label="Messages" />
//           <NavItem icon={<FiSettings />} label="Settings" />
//           <button
//             onClick={handleLogout}
//             className="flex items-center text-red-500 mt-8 hover:underline"
//           >
//             <FiLogOut className="mr-2" /> Logout
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 space-y-8">
//         {/* Header */}
//         <header className="flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <img
//               src={brandInfo.logo}
//               alt="Brand Logo"
//               className="w-16 h-16 rounded-full object-cover"
//             />
//             <div>
//               <h1 className="text-2xl font-bold">Welcome, {brandInfo.name}</h1>
//               <p className="text-sm text-gray-500">Here’s your dashboard overview</p>
//             </div>
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
//             + Post New Campaign
//           </button>
//         </header>

//         {/* Stats Summary */}
//         <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           <StatCard title="Total Campaigns" value={brandInfo.totalCampaigns} />
//           <StatCard title="Active Campaigns" value={brandInfo.activeCampaigns} />
//           <StatCard title="Pending Requests" value={brandInfo.pendingRequests} />
//         </section>

//         {/* Campaign Metrics */}
//         <section>
//           <h2 className="text-xl font-semibold mb-4">📊 Campaign Metrics</h2>
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//             {campaignMetrics.map((metric, i) => (
//               <div key={i} className="bg-white p-4 rounded shadow text-center">
//                 <p className="text-gray-500">{metric.label}</p>
//                 <p className="text-xl font-bold">{metric.value}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Recommended Influencers */}
//         <section>
//           <h2 className="text-xl font-semibold mb-4">🎯 Recommended Influencers</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             {recommendedInfluencers.map((inf, i) => (
//               <div key={i} className="bg-white p-4 rounded shadow text-center">
//                 <img
//                   src={inf.profileImage}
//                   alt={inf.name}
//                   className="w-20 h-20 rounded-full mx-auto mb-2 object-cover"
//                 />
//                 <h3 className="font-bold">{inf.name}</h3>
//                 <p className="text-sm text-gray-500">{inf.niche} | {inf.location}</p>
//                 <div className="mt-2 flex justify-center gap-2">
//                   <button className="text-sm text-blue-600 hover:underline">View</button>
//                   <button className="text-sm text-green-600 hover:underline">Invite</button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Collaboration Status (Kanban-style) */}
//         <section>
//           <h2 className="text-xl font-semibold mb-4">🧩 Collaboration Status</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
//             {Object.entries(collaborationStatus).map(([status, names], i) => (
//               <div key={i} className="bg-white p-4 rounded shadow">
//                 <h3 className="font-bold text-blue-600 mb-2">{status}</h3>
//                 {names.length ? (
//                   names.map((name, j) => (
//                     <div key={j} className="bg-gray-100 p-2 rounded mb-2 text-sm">{name}</div>
//                   ))
//                 ) : (
//                   <p className="text-sm text-gray-400 italic">No entries</p>
//                 )}
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Recent Campaigns (Static) */}
//         <section>
//           <h2 className="text-xl font-semibold mb-4">📁 Recent Campaigns</h2>
//           <div className="bg-white p-4 rounded shadow-sm">
//             <p className="text-gray-600">You haven’t posted any new campaigns recently.</p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// // --- Subcomponents ---
// const NavItem = ({ icon, label }) => (
//   <div className="flex items-center text-gray-700 hover:text-blue-600 cursor-pointer">
//     <span className="mr-2">{icon}</span>
//     {label}
//   </div>
// );

// const StatCard = ({ title, value }) => (
//   <div className="bg-white p-4 rounded shadow text-center">
//     <p className="text-gray-500">{title}</p>
//     <p className="text-2xl font-bold">{value}</p>
//   </div>
// );

// export default BrandDashboard;





// import React, { useState } from "react";
// import {
//   HomeIcon,ChatBubbleLeftRightIcon,Cog6ToothIcon,XMarkIcon,PlusCircleIcon,ClipboardDocumentListIcon, 
//   UsersIcon,ChartBarIcon,CreditCardIcon} from "@heroicons/react/24/outline";
// import { Bar } from "react-chartjs-2";
// import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,LineElement,PointElement,Legend,Tooltip,
// } from "chart.js";

// // Register Chart.js components
// ChartJS.register(CategoryScale,LinearScale,BarElement,LineElement,PointElement,Legend,Tooltip);

// const BrandDashboard = () => {
//   const [activeView, setActiveView] = useState("dashboard");
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isPostModalOpen, setIsPostModalOpen] = useState(false);
//   const [selectedCampaign, setSelectedCampaign] = useState(null);
//   const [chatModalOpen, setChatModalOpen] = useState(false);
//   const [selectedChat, setSelectedChat] = useState(null);

//   // Mock Data
//   const influencers = [
//     { name: "Aarav Sharma", niche: "Fashion", followers: "120K" },
//     { name: "Priya Verma", niche: "Tech", followers: "85K" },
//     { name: "Rahul Mehta", niche: "Travel", followers: "150K" },
//   ];

//   const campaigns = [
//     { id: 1, name: "Summer Sale", status: "Ongoing" },
//     { id: 2, name: "Tech Expo", status: "Completed" },
//     { id: 3, name: "Travel Diaries", status: "Planned" },
//   ];

//   const messages = [
//     { id: 1, sender: "Aarav Sharma", lastMsg: "Looking forward to our collab!", time: "10:30 AM" },
//     { id: 2, sender: "Priya Verma", lastMsg: "Please share the brief.", time: "9:15 AM" },
//     { id: 3, sender: "Rahul Mehta", lastMsg: "Campaign is live now!", time: "Yesterday" },
//   ];

//   // Chart Data
//   const chartData = {
//     labels: ["Jan", "Feb", "Mar", "Apr", "May"],
//     datasets: [
//       {
//         type: "bar",
//         label: "Engagement",
//         data: [500, 700, 800, 650, 900],
//         backgroundColor: "rgba(37, 99, 235, 0.6)",
//       },
//       {
//         type: "line",
//         label: "Conversions",
//         data: [50, 65, 70, 60, 80],
//         borderColor: "rgba(234, 88, 12, 1)",
//         backgroundColor: "rgba(234, 88, 12, 0.2)",
//         fill: true,
//       },
//     ],
//   };

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: <HomeIcon className="h-6 w-6" /> },
//     { id: "postcampaign", label: "Post Campaign", icon: <PlusCircleIcon className="h-6 w-6" /> },
//     { id: "managecampaign", label: "Manage Campaign", icon: <ClipboardDocumentListIcon className="h-6 w-6" /> },
//     { id: "browseinfluencers", label: "Browse Influencers", icon: <UsersIcon className="h-6 w-6" /> },
//     { id: "messages", label: "Messages", icon: <ChatBubbleLeftRightIcon className="h-6 w-6" /> },
//     { id: "reports", label: "Reports", icon: <ChartBarIcon className="h-6 w-6" /> },
//     { id: "billing", label: "Billing", icon: <CreditCardIcon className="h-6 w-6" /> },
  
//     { id: "settings", label: "Settings", icon: <Cog6ToothIcon className="h-6 w-6" /> },

//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar Overlay */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed lg:static z-20 h-full w-64 bg-white shadow-lg transform ${
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } transition-transform duration-300 lg:translate-x-0`}
//       >
//         <div className="flex items-center justify-between px-4 h-16 border-b">
//           <h2 className="text-xl font-bold text-blue-600">CollabSphere</h2>
//           <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
//             <XMarkIcon className="h-6 w-6" />
//           </button>
//         </div>
//         <nav className="mt-4">
//           {menuItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => {
//                 setActiveView(item.id);
//                 setIsSidebarOpen(false);
//               }}
//               className={`flex items-center w-full px-4 py-2 text-gray-700 hover:bg-blue-50 ${
//                 activeView === item.id ? "bg-blue-100 text-blue-700 font-semibold" : ""
//               }`}
//             >
//               <span className="mr-3">{item.icon}</span>
//               {item.label}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Top Bar */}
//         <header className="flex items-center justify-between bg-white p-4 shadow-md">
//           <button
//             className="lg:hidden p-2 rounded-md bg-gray-200"
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//           >
//             ☰
//           </button>
//           <h1 className="text-xl font-bold capitalize">
//             {activeView === "dashboard" ? "Brand Dashboard" : activeView}
//           </h1>
//           <button
//             onClick={() => setIsPostModalOpen(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//           >
//             + Post Campaign
//           </button>
//         </header>

//         {/* Content */}
//         <main className="flex-1 overflow-y-auto p-4 space-y-6">
//           {activeView === "dashboard" && (
//             <>
//               {/* Campaign Metrics */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div className="bg-white p-4 shadow rounded-lg">📈 Engagement: 85%</div>
//                 <div className="bg-white p-4 shadow rounded-lg">👥 Reach: 1.2M</div>
//                 <div className="bg-white p-4 shadow rounded-lg">💰 Revenue: ₹2.5L</div>
//               </div>

//               {/* Recommended Influencers */}
//               <div className="bg-white p-4 shadow rounded-lg">
//                 <h2 className="text-lg font-bold mb-3">Recommended Influencers</h2>
//                 <div className="space-y-2">
//                   {influencers.map((inf, idx) => (
//                     <div key={idx} className="flex justify-between items-center border-b pb-2">
//                       <div>
//                         <p className="font-semibold">{inf.name}</p>
//                         <p className="text-sm text-gray-500">{inf.niche} - {inf.followers}</p>
//                       </div>
//                       <button className="text-blue-600">View</button>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Collaboration Status */}
//               <div className="bg-white p-4 shadow rounded-lg">
//                 <h2 className="text-lg font-bold mb-3">Collaboration Status</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   {["Planned", "Ongoing", "Completed"].map((status) => (
//                     <div key={status} className="bg-gray-50 p-3 rounded">
//                       <h3 className="font-semibold mb-2">{status}</h3>
//                       {campaigns
//                         .filter((c) => c.status === status)
//                         .map((c) => (
//                           <div key={c.id} className="flex justify-between items-center mb-1">
//                             {c.name}
//                             <button
//                               className="text-blue-600"
//                               onClick={() => {
//                                 setSelectedCampaign(c);
//                                 setIsEditModalOpen(true);
//                               }}
//                             >
//                               Edit
//                             </button>
//                           </div>
//                         ))}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Influencer Analytics */}
//               <div className="bg-white p-4 shadow rounded-lg">
//                 <h2 className="text-lg font-bold mb-3">Influencer Performance Analytics</h2>
//                 <Bar data={chartData} />
//               </div>
//             </>
//           )}

//           {activeView === "messages" && (
//             <div className="bg-white p-4 shadow rounded-lg">
//               <h2 className="text-lg font-bold mb-3">Messages</h2>
//               <div className="space-y-3">
//                 {messages.map((msg) => (
//                   <div
//                     key={msg.id}
//                     className="p-3 border rounded hover:bg-gray-50 cursor-pointer"
//                     onClick={() => {
//                       setSelectedChat(msg);
//                       setChatModalOpen(true);
//                     }}
//                   >
//                     <p className="font-semibold">{msg.sender}</p>
//                     <p className="text-sm text-gray-500">{msg.lastMsg}</p>
//                     <p className="text-xs text-gray-400">{msg.time}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </main>
//       </div>

//       {/* View/Edit Campaign Modal */}
//       {isEditModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-lg font-bold mb-4">Edit Campaign</h2>
//             <p>Editing: {selectedCampaign?.name}</p>
//             <button
//               className="mt-4 bg-gray-300 px-4 py-2 rounded"
//               onClick={() => setIsEditModalOpen(false)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Post Campaign Modal */}
//       {isPostModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-lg font-bold mb-4">Post New Campaign</h2>
//             <input
//               type="text"
//               placeholder="Campaign Name"
//               className="w-full border p-2 rounded mb-3"
//             />
//             <button
//               className="bg-blue-600 text-white px-4 py-2 rounded"
//               onClick={() => setIsPostModalOpen(false)}
//             >
//               Save
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Chat Modal */}
//       {chatModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white w-96 p-4 rounded shadow-lg">
//             <h2 className="text-lg font-bold mb-2">{selectedChat?.sender}</h2>
//             <div className="h-48 overflow-y-auto border p-2 mb-3">
//               <p className="text-sm">{selectedChat?.lastMsg}</p>
//             </div>
//             <input
//               type="text"
//               placeholder="Type a message..."
//               className="w-full border p-2 rounded mb-2"
//             />
//             <button
//               className="bg-blue-600 text-white px-4 py-2 rounded"
//               onClick={() => setChatModalOpen(false)}
//             >
//               Close Chat
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BrandDashboard;




// import React, { useState } from "react";
// import {
//   HomeIcon,
//   PlusCircleIcon,
//   ClipboardDocumentListIcon,
//   UsersIcon,
//   ChatBubbleLeftRightIcon,
//   ChartBarIcon,
//   CreditCardIcon,
//   Cog6ToothIcon,
//   ArrowRightOnRectangleIcon,
//   XMarkIcon,
// } from "@heroicons/react/24/outline";
// import { Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   PointElement,
//   Legend,
//   Tooltip,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   PointElement,
//   Legend,
//   Tooltip
// );

// const BrandDashboard = () => {
//   const [activeView, setActiveView] = useState("dashboard");
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isPostModalOpen, setIsPostModalOpen] = useState(false);

//   // Mock Data
//   const influencers = [
//     { name: "Aarav Sharma", niche: "Fashion", followers: "120K" },
//     { name: "Priya Verma", niche: "Tech", followers: "85K" },
//     { name: "Rahul Mehta", niche: "Travel", followers: "150K" },
//   ];

//   const campaigns = [
//     { id: 1, name: "Summer Sale", status: "Ongoing" },
//     { id: 2, name: "Tech Expo", status: "Completed" },
//     { id: 3, name: "Travel Diaries", status: "Planned" },
//   ];

//   const chartData = {
//     labels: ["Jan", "Feb", "Mar", "Apr", "May"],
//     datasets: [
//       {
//         type: "bar",
//         label: "Engagement",
//         data: [500, 700, 800, 650, 900],
//         backgroundColor: "rgba(37, 99, 235, 0.6)",
//       },
//       {
//         type: "line",
//         label: "Conversions",
//         data: [50, 65, 70, 60, 80],
//         borderColor: "rgba(234, 88, 12, 1)",
//         backgroundColor: "rgba(234, 88, 12, 0.2)",
//         fill: true,
//       },
//     ],
//   };

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: <HomeIcon className="h-6 w-6" /> },
//     { id: "postcampaign", label: "Post Campaign", icon: <PlusCircleIcon className="h-6 w-6" /> },
//     { id: "managecampaign", label: "Manage Campaign", icon: <ClipboardDocumentListIcon className="h-6 w-6" /> },
//     { id: "browseinfluencers", label: "Browse Influencers", icon: <UsersIcon className="h-6 w-6" /> },
//     { id: "messages", label: "Messages", icon: <ChatBubbleLeftRightIcon className="h-6 w-6" /> },
//     { id: "reports", label: "Reports", icon: <ChartBarIcon className="h-6 w-6" /> },
//     { id: "billing", label: "Billing", icon: <CreditCardIcon className="h-6 w-6" /> },
//     { id: "settings", label: "Settings", icon: <Cog6ToothIcon className="h-6 w-6" /> },
//   ];

//   const logoutItem = { id: "logout", label: "Logout", icon: <ArrowRightOnRectangleIcon className="h-6 w-6" /> };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar Overlay */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed lg:static z-20 h-full w-64 bg-white shadow-lg transform ${
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } transition-transform duration-300 lg:translate-x-0`}
//       >
//         <div className="flex items-center justify-between px-4 h-16 border-b">
//           <h2 className="text-xl font-bold text-blue-600">CollabSphere</h2>
//           <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
//             <XMarkIcon className="h-6 w-6" />
//           </button>
//         </div>
//         <nav className="mt-4 flex flex-col h-[calc(100%-64px)]">
//           <div className="flex-1">
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => {
//                   if (item.id === "postcampaign") {
//                     setIsPostModalOpen(true);
//                   } else {
//                     setActiveView(item.id);
//                   }
//                   setIsSidebarOpen(false);
//                 }}
//                 className={`flex items-center w-full px-4 py-2 text-gray-700 hover:bg-blue-50 ${
//                   activeView === item.id ? "bg-blue-100 text-blue-700 font-semibold" : ""
//                 }`}
//               >
//                 <span className="mr-3">{item.icon}</span>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//           <div className="border-t">
//             <button
//               onClick={() => alert("Logging out...")}
//               className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50"
//             >
//               <span className="mr-3">{logoutItem.icon}</span>
//               {logoutItem.label}
//             </button>
//           </div>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Top Bar */}
//         <header className="flex items-center justify-between bg-white p-4 shadow-md">
//           <button
//             className="lg:hidden p-2 rounded-md bg-gray-200"
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//           >
//             ☰
//           </button>
//           <h1 className="text-xl font-bold capitalize">{activeView.replace(/([a-z])([A-Z])/g, '$1 $2')}</h1>
//         </header>

//         {/* Content */}
//         <main className="flex-1 overflow-y-auto p-4 space-y-6">
//           {activeView === "dashboard" && (
//             <>
//               {/* Campaign Metrics */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div className="bg-white p-4 shadow rounded-lg">📈 Engagement: 85%</div>
//                 <div className="bg-white p-4 shadow rounded-lg">👥 Reach: 1.2M</div>
//                 <div className="bg-white p-4 shadow rounded-lg">💰 Revenue: ₹2.5L</div>
//               </div>

//               {/* Recommended Influencers */}
//               <div className="bg-white p-4 shadow rounded-lg">
//                 <h2 className="text-lg font-bold mb-3">Recommended Influencers</h2>
//                 <div className="space-y-2">
//                   {influencers.map((inf, idx) => (
//                     <div key={idx} className="flex justify-between items-center border-b pb-2">
//                       <div>
//                         <p className="font-semibold">{inf.name}</p>
//                         <p className="text-sm text-gray-500">{inf.niche} - {inf.followers}</p>
//                       </div>
//                       <button className="text-blue-600">View</button>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Influencer Analytics */}
//               <div className="bg-white p-4 shadow rounded-lg">
//                 <h2 className="text-lg font-bold mb-3">Influencer Performance Analytics</h2>
//                 <Bar data={chartData} />
//               </div>
//             </>
//           )}

//           {/* Placeholders for future pages */}
//           {["managecampaign", "browseinfluencers", "messages", "reports", "billing", "settings"].includes(activeView) && (
//             <div className="bg-white p-6 shadow rounded-lg">
//               <h2 className="text-xl font-bold">{activeView.replace(/([a-z])([A-Z])/g, '$1 $2')}</h2>
//               <p className="text-gray-500 mt-2">This section will be developed soon.</p>
//             </div>
//           )}
//         </main>
//       </div>

//       {/* Post Campaign Modal */}
//       {isPostModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-lg font-bold mb-4">Post New Campaign</h2>
//             <input
//               type="text"
//               placeholder="Campaign Name"
//               className="w-full border p-2 rounded mb-3"
//             />
//             <button
//               className="bg-blue-600 text-white px-4 py-2 rounded"
//               onClick={() => setIsPostModalOpen(false)}
//             >
//               Save
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BrandDashboard;



// import React, { useState } from "react";
// import {
//   HomeIcon,
//   PlusCircleIcon,
//   ClipboardDocumentListIcon,
//   UsersIcon,
//   ChatBubbleLeftRightIcon,
//   ChartBarIcon,
//   CreditCardIcon,
//   Cog6ToothIcon,
//   ArrowRightOnRectangleIcon,
// } from "@heroicons/react/24/outline";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   PointElement,
//   Legend,
//   Tooltip,
// } from "chart.js";
// import { Chart } from "react-chartjs-2";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   PointElement,
//   Legend,
//   Tooltip
// );

// export default function BrandDashboard() {
//   const [activeView, setActiveView] = useState("dashboard");
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   // ===== Mock Data =====
//   const campaignSummary = [
//     { title: "Active Campaigns", count: 5, color: "bg-green-100 text-green-700" },
//     { title: "Pending Campaigns", count: 3, color: "bg-yellow-100 text-yellow-700" },
//     { title: "Closed Campaigns", count: 8, color: "bg-red-100 text-red-700" },
//   ];

//   const metrics = [
//     { title: "Total Engagements", value: "12.5K", color: "bg-blue-100 text-blue-700" },
//     { title: "Applications", value: "340", color: "bg-purple-100 text-purple-700" },
//   ];

//   const collaborationStatus = {
//     Ongoing: [
//       { campaign: "Summer Sale", influencers: 3 },
//       { campaign: "Winter Fest", influencers: 4 },
//     ],
//     Pending: [
//       { campaign: "Tech Expo", influencers: 2 },
//       { campaign: "Travel Diaries", influencers: 1 },
//     ],
//     Completed: [
//       { campaign: "Diwali Dhamaka", influencers: 5 },
//       { campaign: "Food Fiesta", influencers: 3 },
//     ],
//   };

//   // Chart Data
//   const engagementData = {
//     labels: ["Jan", "Feb", "Mar", "Apr", "May"],
//     datasets: [
//       {
//         type: "bar",
//         label: "Engagement",
//         data: [500, 700, 800, 650, 900],
//         backgroundColor: "rgba(37, 99, 235, 0.6)",
//       },
//       {
//         type: "line",
//         label: "Conversions",
//         data: [50, 65, 70, 60, 80],
//         borderColor: "rgba(234, 88, 12, 1)",
//         backgroundColor: "rgba(234, 88, 12, 0.2)",
//         fill: true,
//       },
//     ],
//   };

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: <HomeIcon className="h-6 w-6" /> },
//     { id: "postcampaign", label: "Post Campaign", icon: <PlusCircleIcon className="h-6 w-6" /> },
//     { id: "managecampaign", label: "Manage Campaign", icon: <ClipboardDocumentListIcon className="h-6 w-6" /> },
//     { id: "browseinfluencers", label: "Browse Influencers", icon: <UsersIcon className="h-6 w-6" /> },
//     { id: "messages", label: "Messages", icon: <ChatBubbleLeftRightIcon className="h-6 w-6" /> },
//     { id: "reports", label: "Reports", icon: <ChartBarIcon className="h-6 w-6" /> },
//     { id: "billing", label: "Billing", icon: <CreditCardIcon className="h-6 w-6" /> },
//     { id: "settings", label: "Settings", icon: <Cog6ToothIcon className="h-6 w-6" /> },
//   ];

//   const logoutItem = { id: "logout", label: "Logout", icon: <ArrowRightOnRectangleIcon className="h-6 w-6" /> };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className={`bg-white shadow-lg p-4 flex flex-col ${isSidebarOpen ? "w-60" : "w-20"} transition-all`}>
//         <div className="flex-1">
//           {menuItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => setActiveView(item.id)}
//               className={`flex items-center gap-3 p-2 rounded-md mb-2 ${
//                 activeView === item.id ? "bg-blue-500 text-white" : "hover:bg-blue-100"
//               }`}
//             >
//               {item.icon}
//               {isSidebarOpen && <span>{item.label}</span>}
//             </button>
//           ))}
//         </div>
//         <div>
//           <button className="flex items-center gap-3 p-2 rounded-md hover:bg-red-100 text-red-600">
//             {logoutItem.icon}
//             {isSidebarOpen && <span>{logoutItem.label}</span>}
//           </button>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 p-6 overflow-auto">
//         {activeView === "dashboard" && (
//           <>
//             {/* Campaign Summary */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//               {campaignSummary.map((item, idx) => (
//                 <div key={idx} className={`p-4 rounded shadow ${item.color}`}>
//                   <p className="text-lg font-semibold">{item.title}</p>
//                   <p className="text-2xl font-bold">{item.count}</p>
//                 </div>
//               ))}
//             </div>

//             {/* Metrics */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//               {metrics.map((item, idx) => (
//                 <div key={idx} className={`p-4 rounded shadow ${item.color}`}>
//                   <p className="text-lg font-semibold">{item.title}</p>
//                   <p className="text-2xl font-bold">{item.value}</p>
//                 </div>
//               ))}
//             </div>

//             {/* Chart */}
//             <div className="bg-white shadow rounded p-4 mb-6">
//               <h2 className="text-xl font-semibold mb-4">Engagement vs Conversions</h2>
//               <Chart type="bar" data={engagementData} />
//             </div>

//             {/* Kanban Collaboration Status */}
//             <h2 className="text-xl font-semibold mb-4">Collaboration Status</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               {Object.entries(collaborationStatus).map(([status, campaigns], idx) => (
//                 <div key={idx} className="bg-white shadow rounded p-4">
//                   <h3 className="font-semibold text-lg mb-3">{status}</h3>
//                   {campaigns.map((c, cIdx) => (
//                     <div key={cIdx} className="bg-gray-100 p-3 rounded mb-2">
//                       <p className="font-medium">{c.campaign}</p>
//                       <p className="text-sm text-gray-500">{c.influencers} influencers</p>
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </>
//         )}

//         {activeView !== "dashboard" && (
//           <div className="bg-white shadow rounded p-6 text-center">
//             <p className="text-gray-500">
//               This is the placeholder for {activeView.replace(/([a-z])([A-Z])/g, "$1 $2")}.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }




import React, { useState } from "react";
import BrowseInfluencers from "./BrowseInfluencers";
import Reports from "./Dashboard/Reports";
import {
  HomeIcon,
  PlusCircleIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  CreditCardIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import ManageCampaigns from "./Dashboard/ManageCampaigns";
import Messages from "./Dashboard/Messages";
import Billing from "./Dashboard/Billing";
import PostCampaign from "./Dashboard/PostCampaign";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip
);

export default function BrandDashboard() {
  const [activeView, setActiveView] = useState("dashboard");

  // ===== Mock Data =====
  const campaignSummary = [
    { title: "Active Campaigns", count: 5, color: "bg-green-100 text-green-700" },
    { title: "Pending Campaigns", count: 3, color: "bg-yellow-100 text-yellow-700" },
    { title: "Closed Campaigns", count: 8, color: "bg-red-100 text-red-700" },
  ];

  const metrics = [
    { title: "Total Engagements", value: "12.5K", color: "bg-blue-100 text-blue-700" },
    { title: "Applications", value: "340", color: "bg-purple-100 text-purple-700" },
  ];

  const collaborationStatus = {
    Ongoing: [
      { campaign: "Summer Sale", influencers: 3 },
      { campaign: "Winter Fest", influencers: 4 },
    ],
    Pending: [
      { campaign: "Tech Expo", influencers: 2 },
      { campaign: "Travel Diaries", influencers: 1 },
    ],
    Completed: [
      { campaign: "Diwali Dhamaka", influencers: 5 },
      { campaign: "Food Fiesta", influencers: 3 },
    ],
  };

  // Chart Data
  const engagementData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        type: "bar",
        label: "Engagement",
        data: [500, 700, 800, 650, 900],
        backgroundColor: "rgba(37, 99, 235, 0.6)",
      },
      {
        type: "line",
        label: "Conversions",
        data: [50, 65, 70, 60, 80],
        borderColor: "rgba(234, 88, 12, 1)",
        backgroundColor: "rgba(234, 88, 12, 0.2)",
        fill: true,
      },
    ],
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <HomeIcon className="h-6 w-6" /> },
    { id: "postcampaign", label: "Post Campaign", icon: <PlusCircleIcon className="h-6 w-6" /> },
    { id: "managecampaign", label: "Manage Campaign", icon: <ClipboardDocumentListIcon className="h-6 w-6" /> },
    { id: "browseinfluencers", label: "Browse Influencers", icon: <UsersIcon className="h-6 w-6" /> },
    { id: "messages", label: "Messages", icon: <ChatBubbleLeftRightIcon className="h-6 w-6" /> },
    { id: "reports", label: "Reports", icon: <ChartBarIcon className="h-6 w-6" /> },
    { id: "billing", label: "Billing", icon: <CreditCardIcon className="h-6 w-6" /> },
    { id: "settings", label: "Settings", icon: <Cog6ToothIcon className="h-6 w-6" /> },
  ];

  const logoutItem = { id: "logout", label: "Logout", icon: <ArrowRightOnRectangleIcon className="h-6 w-6" /> };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-white shadow-lg p-4 flex flex-col w-60">
        <div className="flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center gap-3 p-2 rounded-md mb-2 w-full text-left transition-all duration-200 ${
                activeView === item.id
                  ? "bg-blue-500 text-white shadow-md"
                  : "hover:bg-blue-100 hover:shadow"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div>
          <button className="flex items-center gap-3 p-2 rounded-md hover:bg-red-100 hover:shadow text-red-600 w-full text-left transition-all duration-200">
            {logoutItem.icon}
            <span>{logoutItem.label}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto animate-fadeIn">
        {activeView === "dashboard" && (
          <>
            {/* Campaign Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {campaignSummary.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded shadow ${item.color} transition-transform duration-300 hover:scale-105 hover:shadow-lg`}
                >
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="text-2xl font-bold">{item.count}</p>
                </div>
              ))}
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {metrics.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded shadow ${item.color} transition-transform duration-300 hover:scale-105 hover:shadow-lg`}
                >
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="text-2xl font-bold">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white shadow rounded p-4 mb-6 transition-all duration-300 hover:shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Engagement vs Conversions</h2>
              <Chart type="bar" data={engagementData} />
            </div>

            {/* Kanban Collaboration Status */}
            <h2 className="text-xl font-semibold mb-4">Collaboration Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(collaborationStatus).map(([status, campaigns], idx) => (
                <div
                  key={idx}
                  className="bg-white shadow rounded p-4 transition-all duration-300 hover:shadow-lg"
                >
                  <h3 className="font-semibold text-lg mb-3">{status}</h3>
                  {campaigns.map((c, cIdx) => (
                    <div
                      key={cIdx}
                      className="bg-gray-100 p-3 rounded mb-2 transition-transform duration-300 hover:scale-105 hover:shadow"
                    >
                      <p className="font-medium">{c.campaign}</p>
                      <p className="text-sm text-gray-500">{c.influencers} influencers</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}



          {activeView === "browseinfluencers" && <BrowseInfluencers />}
          {activeView ==="managecampaign" && < ManageCampaigns/>}
          {activeView ==="messages" && <Messages/>}
          {activeView==="reports" && <Reports />}
          {activeView === "billing" && <Billing />  }
          {activeView === "postcampaign" && <PostCampaign/>}



        {activeView !== "dashboard" && (
          <div className="bg-white shadow rounded p-6 text-center animate-fadeIn">
            <p className="text-gray-500">
              This is the placeholder for {activeView.replace(/([a-z])([A-Z])/g, "$1 $2")}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
