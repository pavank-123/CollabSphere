// import React, { useState } from 'react';
// import { FcGoogle } from 'react-icons/fc';
// import { FaFacebook } from 'react-icons/fa';

// const InfluencerLogin = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   const toggleAuthMode = () => {
//     setIsLogin(!isLogin);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-white p-4">
//       <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
//         <h2 className="text-2xl font-bold text-center mb-6">
//           {isLogin ? 'Influencer Login' : 'Influencer Sign Up'}
//         </h2>

//         {isLogin ? (
//           <form className="space-y-4">
//             <input type="text" placeholder="Username" className="w-full px-4 py-2 border rounded" />
//             <input type="password" placeholder="Password" className="w-full px-4 py-2 border rounded" />
//             <div className="flex justify-between items-center text-sm">
//               <a href="#" className="text-blue-600 hover:underline">Forgot Password?</a>
//             </div>
//             <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition duration-200">
//               Login
//             </button>
//             <div className="flex items-center justify-center gap-4 mt-4">
//               <FcGoogle className="text-2xl cursor-pointer" />
//               <FaFacebook className="text-2xl text-blue-600 cursor-pointer" />
//             </div>
//           </form>
//         ) : (
//           <form className="space-y-4">
//             <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded" />
//             <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" />
//             <input type="password" placeholder="Password" className="w-full px-4 py-2 border rounded" />
//             <input type="tel" placeholder="Contact Number" className="w-full px-4 py-2 border rounded" />
//             <input type="text" placeholder="Social Media Platforms (e.g., Instagram, YouTube)" className="w-full px-4 py-2 border rounded" />
//             <input type="text" placeholder="Follower Count" className="w-full px-4 py-2 border rounded" />
//             <input type="text" placeholder="Niche/Category (e.g., Fashion, Tech)" className="w-full px-4 py-2 border rounded" />
//             <input type="url" placeholder="Social Media Profile Link" className="w-full px-4 py-2 border rounded" />
//             <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition duration-200">
//               Sign Up
//             </button>
//             <div className="flex items-center justify-center gap-4 mt-4">
//               <FcGoogle className="text-2xl cursor-pointer" />
//               <FaFacebook className="text-2xl text-blue-600 cursor-pointer" />
//             </div>
//           </form>
//         )}

//         <p className="text-center mt-6 text-sm">
//           {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
//           <button onClick={toggleAuthMode} className="text-purple-600 font-semibold hover:underline">
//             {isLogin ? 'Sign Up' : 'Login'}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default InfluencerLogin;



// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaGoogle, FaFacebookF } from "react-icons/fa";

// import pexels from '../assets/pexels.jpg'

// const InfluencerLogin = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   const handleToggle = () => setIsLogin(!isLogin);

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Image Side */}
//       <motion.div
//         initial={{ x: -100, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100"
//       >
//         <img
//           src={pexels}
//           alt="Inspiration"
//           className="w-4/5 rounded-xl shadow-lg"
//         />
//       </motion.div>

//       {/* Right Form Side */}
//       <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
//         <motion.div
//           initial={{ y: 20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           className="w-full max-w-md"
//         >
//           <h2 className="text-3xl font-bold mb-6 text-center">
//             {isLogin ? "Influencer Login" : "Influencer Signup"}
//           </h2>

//           <form className="space-y-5">
//             {!isLogin && (
//               <>
//                 <input
//                   type="text"
//                   placeholder="Full Name"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Username"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </>
//             )}
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             <input
//               type="password"
//               placeholder="Password"
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />

//             {!isLogin && (
//               <>
//                 <select
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="">Select Category</option>
//                   <option value="fashion">Fashion</option>
//                   <option value="tech">Tech</option>
//                   <option value="fitness">Fitness</option>
//                 </select>
//                 <input
//                   type="text"
//                   placeholder="Platform (e.g., Instagram)"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Followers Count"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </>
//             )}

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//             >
//               {isLogin ? "Login" : "Register"}
//             </button>

//             <div className="text-center text-sm text-gray-500">
//               {isLogin ? "Don't have an account?" : "Already have an account?"}
//               <button
//                 type="button"
//                 className="text-blue-600 ml-1 hover:underline"
//                 onClick={handleToggle}
//               >
//                 {isLogin ? "Sign up" : "Login"}
//               </button>
//             </div>

//             <div className="flex items-center justify-center gap-4 mt-4">
//               <FaGoogle className="text-xl text-red-500 cursor-pointer" />
//               <FaFacebookF className="text-xl text-blue-700 cursor-pointer" />
//             </div>
//           </form>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default InfluencerLogin;



import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import pexels from "../assets/pexels.jpg";

const InfluencerLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setOtpSent(false);
    setOtp("");
  };

  const handleSendOtp = () => {
    // Placeholder: Trigger your backend OTP API here
    alert("OTP sent to your email!");
    setOtpSent(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin && otpSent && otp.length === 6) {
      alert("Logged in successfully with OTP!");
    } else if (!isLogin) {
      alert("Registered successfully!");
    } else {
      alert("Please enter valid OTP.");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Image */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100"
      >
        <img src={pexels} alt="Inspiration" className="w-4/5 rounded-xl shadow-lg" />
      </motion.div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">
            {isLogin ? "Influencer Login" : "Influencer Signup"}
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Signup Only Fields */}
            {!isLogin && (
              <>
                <input type="text" placeholder="Full Name" className="input-field" />
                <input type="email" placeholder="Email" className="input-field" />
                <input type="text" placeholder="Embed Location " className="input-field" />

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Upload Profile Image</label>
                <input type="file" accept="image/*" className="input-field p-1" />
                </div>
                <input type="text" placeholder="Verified Badge (e.g. Elite, Master)" className="input-field" />

                <input type="text" placeholder="Platform Links (comma separated)" className="input-field" />
                <textarea placeholder="About" rows="3" className="input-field resize-none" />
              </>
            )}

            {/* Login Fields */}
            {isLogin && (
              <>
                <input type="email" placeholder="Email" className="input-field" />
                <input type="text" placeholder="Mobile Number" className="input-field" />
                {!otpSent ? (
                  <button
                    type="button"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                    onClick={handleSendOtp}
                  >
                    Send OTP
                  </button>
                ) : (
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    className="input-field"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                )}
              </>
            )}

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
              {isLogin ? "Login" : "Register"}
            </button>

            <div className="text-center text-sm text-gray-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                className="text-blue-600 ml-1 hover:underline"
                onClick={handleToggle}
              >
                {isLogin ? "Sign up" : "Login"}
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 mt-4">
              <FaGoogle className="text-xl text-red-500 cursor-pointer" />
              <FaFacebookF className="text-xl text-blue-700 cursor-pointer" />
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

// Tailwind input utility class
const style = document.createElement('style');
style.innerHTML = `
  .input-field {
    width: 100%;
    padding: 0.5rem 1rem;
    border: 1px solid #ccc;
    border-radius: 0.375rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input-field:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
  }
`;
document.head.appendChild(style);

export default InfluencerLogin;
