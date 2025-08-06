
// import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const LoginBoth = () => {
//   const { role } = useParams();
//   const [isLogin, setIsLogin] = useState(true);
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState('');
    
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     contactNumber: '',
//     password: '',
//     companyName: '',
//     website: '',
//     industry: '',
//     targetAudience: '',
//     brandLogo: '',
//     brandDescription: '',
//     socialMediaLinks: '',
//     profileImage: '',
//     location: '',
//     bio: '',
//     platformLinks: '',
//     verifiedBadge: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value,
//     });
//   };

//   const sendOtp = () => {
//     if (!formData.email && !formData.contactNumber) {
//       toast.error('Enter email or contact number to receive OTP');
//       return;
//     }
//     setOtpSent(true);
//     toast.success('Mock OTP sent!');
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     toast.success(isLogin ? 'Logged in!' : 'Registered successfully!');
//   };

//   return (
//     <div className="flex min-h-screen bg-white">
//       {/* Left Side Image */}
//       <div className="hidden md:flex w-1/2 items-center justify-center bg-indigo-100">
//         <img
//           src="/sample.jpg"
//           alt="Auth Illustration"
//           className="max-w-md rounded-xl shadow-xl"
//         />
//       </div>

//       {/* Right Side Form */}
//       <div className="flex flex-col w-full md:w-1/2 justify-center p-10">
//         <h2 className="text-3xl font-bold text-center mb-6">
//           {isLogin
//             ? `${role === 'brand' ? 'Brand' : 'Influencer'} Login`
//             : `${role === 'brand' ? 'Brand' : 'Influencer'} Registration`}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {!isLogin && (
//             <>
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name"
//                 className="input"
//                 value={formData.fullName}
//                 onChange={handleChange}
//               />

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 className="input"
//                 value={formData.email}
//                 onChange={handleChange}
//               />

//               <input
//                 type="text"
//                 name="contactNumber"
//                 placeholder="Contact Number"
//                 className="input"
//                 value={formData.contactNumber}
//                 onChange={handleChange}
//               />

//               {/* Brand specific */}
//               {role === 'brand' && (
//                 <>
//                   <input
//                     type="text"
//                     name="companyName"
//                     placeholder="Brand Name"
//                     className="input"
//                     value={formData.companyName}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="website"
//                     placeholder="Website"
//                     className="input"
//                     value={formData.website}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="industry"
//                     placeholder="Industry/Niche"
//                     className="input"
//                     value={formData.industry}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="targetAudience"
//                     placeholder="Target Audience"
//                     className="input"
//                     value={formData.targetAudience}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="brandLogo"
//                     placeholder="Brand Logo URL"
//                     className="input"
//                     value={formData.brandLogo}
//                     onChange={handleChange}
//                   />
//                   <textarea
//                     name="brandDescription"
//                     placeholder="Brand Description"
//                     className="input"
//                     value={formData.brandDescription}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="socialMediaLinks"
//                     placeholder="Social Media Links"
//                     className="input"
//                     value={formData.socialMediaLinks}
//                     onChange={handleChange}
//                   />
//                 </>
//               )}

//               {/* Influencer specific */}
//               {role === 'influencer' && (
//                 <>
//                   <input
//                     type="text"
//                     name="profileImage"
//                     placeholder="Profile Image URL"
//                     className="input"
//                     value={formData.profileImage}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="location"
//                     placeholder="Location"
//                     className="input"
//                     value={formData.location}
//                     onChange={handleChange}
//                   />
//                   <textarea
//                     name="bio"
//                     placeholder="Bio"
//                     className="input"
//                     value={formData.bio}
//                     onChange={handleChange}
//                   />
//                   <input
//                     type="text"
//                     name="platformLinks"
//                     placeholder="Platform Links"
//                     className="input"
//                     value={formData.platformLinks}
//                     onChange={handleChange}
//                   />
//                   <label className="flex items-center space-x-2 text-sm text-gray-600">
//                     <input
//                       type="checkbox"
//                       name="verifiedBadge"
//                       checked={formData.verifiedBadge}
//                       onChange={handleChange}
//                     />
//                     <span>Verified Badge</span>
//                   </label>
//                 </>
//               )}
//             </>
//           )}

//           {/* Login Fields or OTP */}
//           {isLogin && (
//             <>
//               <input
//                 type="text"
//                 name="email"
//                 placeholder="Email or Mobile"
//                 className="input"
//                 value={formData.email}
//                 onChange={handleChange}
//               />

//               {!otpSent ? (
//                 <button
//                   type="button"
//                   className="w-full bg-indigo-600 text-white py-2 rounded-lg"
//                   onClick={sendOtp}
//                 >
//                   Send OTP
//                 </button>
//               ) : (
//                 <input
//                   type="text"
//                   placeholder="Enter OTP"
//                   className="input"
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                 />
//               )}
//             </>
//           )}

//           <button
//             type="submit"
//             className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
//           >
//             {isLogin ? 'Login' : 'Register'}
//           </button>

//           <p
//             className="text-center text-sm text-indigo-600 cursor-pointer hover:underline"
//             onClick={() => setIsLogin(!isLogin)}
//           >
//             {isLogin
//               ? 'New here? Register now'
//               : 'Already have an account? Login'}
//           </p>

//           <div className="flex items-center my-2">
//             <div className="flex-grow h-px bg-gray-300" />
//             <span className="px-3 text-sm text-gray-500">or</span>
//             <div className="flex-grow h-px bg-gray-300" />
//           </div>

//           <div className="flex gap-4 justify-center">
//             <button
//               type="button"
//               className="flex items-center px-4 py-2 border rounded-lg shadow-sm hover:bg-gray-100"
//             >
//               <img src="https://img.icons8.com/color/16/google-logo.png" alt="Google" className="mr-2" />
//               Google
//             </button>
//             <button
//               type="button"
//               className="flex items-center px-4 py-2 border rounded-lg shadow-sm hover:bg-gray-100"
//             >
//               <img src="https://img.icons8.com/color/16/facebook.png" alt="Facebook" className="mr-2" />
//               Facebook
//             </button>
//           </div>
//         </form>

//         <ToastContainer position="top-center" />
//       </div>
//     </div>
//   );
// };

// export default LoginBoth;









// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import sample from '../assets/sample1.jpg';

// const LoginBoth = () => {
//   const { role } = useParams(); // brand | influencer
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({
//     email: '',
//     otp: '',
//     fullName: '',
//     contact: '',
//     brandName: '',
//     website: '',
//     niche: '',
//     targetAudience: '',
//     description: '',
//     location: '',
//     profileImage: '',
//     socialLinks: '',
//   });
//   const [otpSent, setOtpSent] = useState(false);

//   useEffect(() => {
//     setIsLogin(true); // default to login when route changes
//   }, [role]);

//   const handleInput = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSendOtp = () => {
//     if (formData.email.trim() === '') {
//       alert('Enter Email or Mobile Number');
//       return;
//     }
//     setOtpSent(true);
//     alert('OTP Sent (mock)');
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     alert('Login successful (mock)');
//   };

//   const handleRegister = (e) => {
//     e.preventDefault();
//     alert(`${role} registered successfully (mock)`);
//   };

//   const renderLoginForm = () => (
//     <form onSubmit={handleLogin} className="space-y-4">
//       <h2 className="text-2xl font-bold mb-2 text-center">{role === 'brand' ? 'Brand Login' : 'Influencer Login'}</h2>
//       <input
//         type="text"
//         name="email"
//         placeholder="Email or Mobile Number"
//         className="w-full border rounded-lg px-4 py-2"
//         value={formData.email}
//         onChange={handleInput}
//       />
//       <div className="flex gap-2">
//         <input
//           type="text"
//           name="otp"
//           placeholder="Enter OTP"
//           className="w-full border rounded-lg px-4 py-2"
//           value={formData.otp}
//           onChange={handleInput}
//         />
//         <button
//           type="button"
//           onClick={handleSendOtp}
//           className="bg-blue-500 text-white px-4 py-2 rounded-lg"
//         >
//           {otpSent ? 'Resend OTP' : 'Send OTP'}
//         </button>
//       </div>
//       <button type="submit" className="bg-green-600 text-white w-full py-2 rounded-lg">
//         Login
//       </button>
//       <p className="text-center text-sm mt-2">
//         Don’t have an account?{' '}
//         <button type="button" className="text-blue-600 underline" onClick={() => setIsLogin(false)}>
//           Register here
//         </button>
//       </p>
//     </form>
//   );

//   const renderRegistrationForm = () => (
//     <form onSubmit={handleRegister} className="space-y-4">
//       <h2 className="text-2xl font-bold mb-2 text-center">{role === 'brand' ? 'Brand Registration' : 'Influencer Registration'}</h2>
//       <input type="text" name="fullName" placeholder="Full Name" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//       <input type="email" name="email" placeholder="Email" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//       <input type="text" name="contact" placeholder="Contact Number" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />

//       {role === 'brand' ? (
//         <>
//           <input type="text" name="brandName" placeholder="Brand Name" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <input type="text" name="website" placeholder="Website Link" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <input type="text" name="niche" placeholder="Industry/Niche" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <input type="text" name="targetAudience" placeholder="Target Audience" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <textarea name="description" placeholder="Business Description" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//         </>
//       ) : (
//         <>
//           <input type="text" name="location" placeholder="Location" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <input type="text" name="profileImage" placeholder="Profile Image URL" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <input type="text" name="socialLinks" placeholder="Social Media Links" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//           <textarea name="description" placeholder="Bio" className="w-full border rounded-lg px-4 py-2" onChange={handleInput} />
//         </>
//       )}

//       <button type="submit" className="bg-green-600 text-white w-full py-2 rounded-lg">
//         Register
//       </button>
//       <p className="text-center text-sm mt-2">
//         Already have an account?{' '}
//         <button type="button" className="text-blue-600 underline" onClick={() => setIsLogin(true)}>
//           Login here
//         </button>
//       </p>
//     </form>
//   );

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Image */}
//       <div className="w-1/2 hidden md:block">
//         <img src={sample} alt="Visual" className="w-full h-full object-cover" />
//       </div>

//       {/* Right Form */}
//       <div className="w-full md:w-1/2 flex items-center justify-center bg-white px-6 py-10">
//         <div className="w-full max-w-md">{isLogin ? renderLoginForm() : renderRegistrationForm()}</div>
//       </div>
//     </div>
//   );
// };

// export default LoginBoth;


// import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const AuthPage = () => {
//   const { role } = useParams(); // expects 'brand' or 'influencer'
//   const [isLogin, setIsLogin] = useState(true);
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [errors, setErrors] = useState({});

//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     contactNumber: '',
//     password: '',
//     companyName: '',
//     website: '',
//     industry: '',
//     targetAudience: '',
//     brandLogo: '',
//     brandDescription: '',
//     socialMediaLinks: '',
//     profileImage: '',
//     location: '',
//     bio: '',
//     platformLinks: '',
//     verifiedBadge: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value,
//     });
//   };

//   const sendOtp = () => {
//     if (!formData.email && !formData.contactNumber) {
//       toast.error('Enter email or contact number to receive OTP');
//       return;
//     }
//     setOtpSent(true);
//     toast.success('Mock OTP sent!');
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newErrors = {};

//     if (!formData.email && !formData.contactNumber) {
//       newErrors.email = 'Email or contact number is required';
//     }

//     if (!isLogin) {
//       if (!formData.fullName) newErrors.fullName = 'Full Name is required';

//       if (role === 'brand') {
//         if (!formData.companyName) newErrors.companyName = 'Brand Name is required';
//         if (!formData.website) newErrors.website = 'Website is required';
//       }

//       if (role === 'influencer') {
//         if (!formData.location) newErrors.location = 'Location is required';
//         if (!formData.bio) newErrors.bio = 'Bio is required';
//       }
//     }

//     if (isLogin && otpSent && !otp) {
//       newErrors.otp = 'OTP is required';
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       toast.success(isLogin ? 'Logged in!' : 'Registered successfully!');
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-white">
//       {/* Left Side Image */}
//       <div className="hidden md:flex w-1/2 items-center justify-center bg-indigo-100">
//         <img
//           src="/sample.jpg"
//           alt="Auth Illustration"
//           className="max-w-md rounded-xl shadow-xl"
//         />
//       </div>

//       {/* Right Side Form */}
//       <div className="flex flex-col w-full md:w-1/2 justify-center p-10">
//         <h2 className="text-3xl font-bold text-center mb-6">
//           {isLogin
//             ? `${role === 'brand' ? 'Brand' : 'Influencer'} Login`
//             : `${role === 'brand' ? 'Brand' : 'Influencer'} Registration`}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Registration Fields */}
//           {!isLogin && (
//             <>
//               {/* Full Name */}
//               <div>
//                 <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
//                 <input type="text" name="fullName" id="fullName" className="input" value={formData.fullName} onChange={handleChange} />
//                 {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
//               </div>

//               {/* Email */}
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
//                 <input type="email" name="email" id="email" className="input" value={formData.email} onChange={handleChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {/* Contact Number */}
//               <div>
//                 <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700">Contact Number</label>
//                 <input type="text" name="contactNumber" id="contactNumber" className="input" value={formData.contactNumber} onChange={handleChange} />
//               </div>

//               {/* Brand Specific */}
//               {role === 'brand' && (
//                 <>
//                   <div>
//                     <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Brand Name</label>
//                     <input type="text" name="companyName" id="companyName" className="input" value={formData.companyName} onChange={handleChange} />
//                     {errors.companyName && <p className="text-red-500 text-sm">{errors.companyName}</p>}
//                   </div>

//                   <div>
//                     <label htmlFor="website" className="block text-sm font-medium text-gray-700">Website</label>
//                     <input type="text" name="website" id="website" className="input" value={formData.website} onChange={handleChange} />
//                     {errors.website && <p className="text-red-500 text-sm">{errors.website}</p>}
//                   </div>

//                   <div>
//                     <label htmlFor="industry" className="block text-sm font-medium text-gray-700">Industry</label>
//                     <input type="text" name="industry" id="industry" className="input" value={formData.industry} onChange={handleChange} />
//                   </div>

//                   <div>
//                     <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700">Target Audience</label>
//                     <input type="text" name="targetAudience" id="targetAudience" className="input" value={formData.targetAudience} onChange={handleChange} />
//                   </div>

//                   <div>
//                     <label htmlFor="brandLogo" className="block text-sm font-medium text-gray-700">Brand Logo URL</label>
//                     <input type="text" name="brandLogo" id="brandLogo" className="input" value={formData.brandLogo} onChange={handleChange} />
//                   </div>

//                   <div>
//                     <label htmlFor="brandDescription" className="block text-sm font-medium text-gray-700">Brand Description</label>
//                     <textarea name="brandDescription" id="brandDescription" className="input" value={formData.brandDescription} onChange={handleChange}></textarea>
//                   </div>

//                   <div>
//                     <label htmlFor="socialMediaLinks" className="block text-sm font-medium text-gray-700">Social Media Links</label>
//                     <input type="text" name="socialMediaLinks" id="socialMediaLinks" className="input" value={formData.socialMediaLinks} onChange={handleChange} />
//                   </div>
//                 </>
//               )}

//               {/* Influencer Specific */}
//               {role === 'influencer' && (
//                 <>
//                   <div>
//                     <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700">Profile Image URL</label>
//                     <input type="text" name="profileImage" id="profileImage" className="input" value={formData.profileImage} onChange={handleChange} />
//                   </div>

//                   <div>
//                     <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
//                     <input type="text" name="location" id="location" className="input" value={formData.location} onChange={handleChange} />
//                     {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
//                   </div>

//                   <div>
//                     <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Bio</label>
//                     <textarea name="bio" id="bio" className="input" value={formData.bio} onChange={handleChange}></textarea>
//                     {errors.bio && <p className="text-red-500 text-sm">{errors.bio}</p>}
//                   </div>

//                   <div>
//                     <label htmlFor="platformLinks" className="block text-sm font-medium text-gray-700">Platform Links</label>
//                     <input type="text" name="platformLinks" id="platformLinks" className="input" value={formData.platformLinks} onChange={handleChange} />
//                   </div>

//                   <label className="flex items-center space-x-2 text-sm text-gray-600">
//                     <input type="checkbox" name="verifiedBadge" checked={formData.verifiedBadge} onChange={handleChange} />
//                     <span>Verified Badge</span>
//                   </label>
//                 </>
//               )}
//             </>
//           )}

//           {/* Login or OTP Section */}
//           {isLogin && (
//             <>
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email or Mobile</label>
//                 <input type="text" name="email" id="email" className="input" value={formData.email} onChange={handleChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {!otpSent ? (
//                 <button type="button" className="w-full bg-indigo-600 text-white py-2 rounded-lg" onClick={sendOtp}>
//                   Send OTP
//                 </button>
//               ) : (
//                 <div>
//                   <label htmlFor="otp" className="block text-sm font-medium text-gray-700">Enter OTP</label>
//                   <input type="text" id="otp" className="input" value={otp} onChange={(e) => setOtp(e.target.value)} />
//                   {errors.otp && <p className="text-red-500 text-sm">{errors.otp}</p>}
//                 </div>
//               )}
//             </>
//           )}

//           {/* Submit Button */}
//           <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
//             {isLogin ? 'Login' : 'Register'}
//           </button>

//           <p className="text-center text-sm text-indigo-600 cursor-pointer hover:underline" onClick={() => setIsLogin(!isLogin)}>
//             {isLogin ? 'New here? Register now' : 'Already have an account? Login'}
//           </p>

//           <div className="flex items-center my-2">
//             <div className="flex-grow h-px bg-gray-300" />
//             <span className="px-3 text-sm text-gray-500">or</span>
//             <div className="flex-grow h-px bg-gray-300" />
//           </div>

//           <div className="flex gap-4 justify-center">
//             <button type="button" className="flex items-center px-4 py-2 border rounded-lg shadow-sm hover:bg-gray-100">
//               <img src="https://img.icons8.com/color/16/google-logo.png" alt="Google" className="mr-2" />
//               Google
//             </button>
//             <button type="button" className="flex items-center px-4 py-2 border rounded-lg shadow-sm hover:bg-gray-100">
//               <img src="https://img.icons8.com/color/16/facebook.png" alt="Facebook" className="mr-2" />
//               Facebook
//             </button>
//           </div>
//         </form>

//         <ToastContainer position="top-center" />
//       </div>
//     </div>
//   );
// };

// export default AuthPage;





// src/pages/AuthPage.jsx

// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import sampleImage from '../assets/sample1.jpg';
// import logo from '../assets/logo1.png';

// const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";

// const AuthPage = () => {
//   const location = useLocation();
//   const roleFromUrl = location.pathname.includes("brand") ? "brand" : "influencer";

//   const [authMode, setAuthMode] = useState('login');
//   const [role, setRole] = useState(roleFromUrl);
//   const [formData, setFormData] = useState({});
//   const [errors, setErrors] = useState({});
//   const [otpSent, setOtpSent] = useState(false);
//   const [timer, setTimer] = useState(0);
//   const [preview, setPreview] = useState(null);

//   useEffect(() => {
//     setRole(roleFromUrl);
//     setAuthMode('login');
//     setFormData({});
//     setErrors({});
//     setOtpSent(false);
//     setTimer(0);
//     setPreview(null);
//   }, [roleFromUrl]);

//   useEffect(() => {
//     if (otpSent && timer > 0) {
//       const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [otpSent, timer]);

//   const validate = () => {
//     const errs = {};
//     if (!formData.email) errs.email = "Email is required";
//     if (authMode === 'register') {
//       if (!formData.fullName) errs.fullName = "Full Name is required";
//       if (role === 'brand') {
//         if (!formData.brandName) errs.brandName = "Brand Name is required";
//         if (!formData.website) errs.website = "Website link is required";
//       } else {
//         if (!formData.location) errs.location = "Location is required";
//       }
//     }
//     return errs;
//   };

//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     if (files) {
//       setFormData({ ...formData, [name]: files[0] });
//       const reader = new FileReader();
//       reader.onloadend = () => setPreview(reader.result);
//       reader.readAsDataURL(files[0]);
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSendOTP = () => {
//     setOtpSent(true);
//     setTimer(30); // mock OTP timer
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const errs = validate();
//     setErrors(errs);
//     if (Object.keys(errs).length === 0) {
//       console.log("Form submitted:", formData);
//       alert("Form Submitted Successfully!");
//     }
//   };

//   return (
//     <div className="flex h-screen">
//       {/* Left: Image */}
//       <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: `url(${sampleImage})` }} />

//       {/* Right: Form */}
//       <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 overflow-y-auto">
//         <img src={logo} alt="Logo" className="w-24 mb-4" />
//         <h2 className="text-3xl font-bold text-gray-800 mb-2">
//           {authMode === 'login' ? `${role === 'brand' ? 'Brand' : 'Influencer'} Login` : `${role === 'brand' ? 'Brand' : 'Influencer'} Registration`}
//         </h2>
//         <p className="text-sm text-gray-500 mb-6">
//           {authMode === 'login' ? 'Login using OTP' : 'Create a new account'}
//         </p>

//         <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
//           {authMode === 'register' && (
//             <>
//               <div>
//                 <label>Full Name</label>
//                 <input type="text" name="fullName" className={inputClass} onChange={handleInputChange} />
//                 {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
//               </div>

//               <div>
//                 <label>Email</label>
//                 <input type="email" name="email" className={inputClass} onChange={handleInputChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {role === 'brand' ? (
//                 <>
//                   <div>
//                     <label>Brand Name</label>
//                     <input type="text" name="brandName" className={inputClass} onChange={handleInputChange} />
//                     {errors.brandName && <p className="text-red-500 text-sm">{errors.brandName}</p>}
//                   </div>
//                   <div>
//                     <label>Website Link</label>
//                     <input type="text" name="website" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Target Audience</label>
//                     <input type="text" name="targetAudience" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Industry/Niche</label>
//                     <input type="text" name="industry" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Brand Logo (Image Upload)</label>
//                     <input type="file" name="brandLogo" accept="image/*" onChange={handleInputChange} />
//                     {preview && <img src={preview} alt="Preview" className="h-20 mt-2" />}
//                   </div>
//                   <div>
//                     <label>Brand Description</label>
//                     <textarea name="brandDescription" className={inputClass} onChange={handleInputChange}></textarea>
//                   </div>
//                   <div>
//                     <label>Social Media Links</label>
//                     <input type="text" name="socialLinks" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Mobile Number</label>
//                     <input type="text" name="mobile" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div>
//                     <label>Profile Image (Upload)</label>
//                     <input type="file" name="profileImage" accept="image/*" onChange={handleInputChange} />
//                     {preview && <img src={preview} alt="Preview" className="h-20 mt-2" />}
//                   </div>
//                   <div>
//                     <label>Location</label>
//                     <input type="text" name="location" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Verified Badge</label>
//                     <input type="text" name="verifiedBadge" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Platform Links</label>
//                     <input type="text" name="platformLinks" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label>Bio</label>
//                     <textarea name="bio" className={inputClass} onChange={handleInputChange}></textarea>
//                   </div>
//                 </>
//               )}
//             </>
//           )}

//           {authMode === 'login' && (
//             <>
//               <div>
//                 <label>Email or Mobile</label>
//                 <input type="text" name="email" className={inputClass} onChange={handleInputChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {!otpSent ? (
//                 <button type="button" onClick={handleSendOTP} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
//                   Send OTP
//                 </button>
//               ) : (
//                 <>
//                   <div>
//                     <label>Enter OTP</label>
//                     <input type="text" name="otp" className={inputClass} />
//                   </div>
//                   <p className="text-sm text-gray-500">
//                     {timer > 0 ? `Resend OTP in ${timer}s` : <span className="text-blue-500 cursor-pointer" onClick={handleSendOTP}>Resend OTP</span>}
//                   </p>
//                 </>
//               )}
//             </>
//           )}

//           <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
//             {authMode === 'login' ? 'Login' : 'Register'}
//           </button>
//         </form>

//         <div className="mt-4 text-sm">
//           {authMode === 'login' ? (
//             <p>
//               Don’t have an account?{" "}
//               <button className="text-blue-600 underline" onClick={() => setAuthMode("register")}>Register</button>
//             </p>
//           ) : (
//             <p>
//               Already have an account?{" "}
//               <button className="text-blue-600 underline" onClick={() => setAuthMode("login")}>Login</button>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthPage;





// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import sampleImage from '../assets/sample1.jpg';
// import logo from '../assets/logo1.png';
// import { useNavigate } from 'react-router-dom'

// const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";

// const AuthPage = () => {
//   const location = useLocation();
//   const roleFromUrl = location.pathname.includes("brand") ? "brand" : "influencer";

//   const [authMode, setAuthMode] = useState('login');
//   const [role, setRole] = useState(roleFromUrl);
//   const [formData, setFormData] = useState({});
//   const [errors, setErrors] = useState({});
//   const [otpSent, setOtpSent] = useState(false);
//   const [timer, setTimer] = useState(0);
//   const [previewBrandLogo, setPreviewBrandLogo] = useState(null);
//   const [previewProfileImage, setPreviewProfileImage] = useState(null);

 


//   useEffect(() => {
//   setRole(roleFromUrl);
//   setFormData({});
//   setErrors({});
//   setOtpSent(false);
//   setTimer(0);
//   setPreviewBrandLogo(null);
//   setPreviewProfileImage(null);
// }, [roleFromUrl]);


//   useEffect(() => {
//     if (otpSent && timer > 0) {
//       const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [otpSent, timer]);

//   const validate = () => {
//     const errs = {};
//     if (!formData.email) {
//       errs.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       errs.email = "Invalid email format";
//     }

//     if (authMode === 'register') {
//       if (!formData.fullName) errs.fullName = "Full Name is required";

//       if (role === 'brand') {
//         if (!formData.brandName) errs.brandName = "Brand Name is required";
//         if (!formData.website) errs.website = "Website link is required";
//         if (formData.mobile && formData.mobile.length < 10) errs.mobile = "Enter a valid mobile number";
//       } else {
//         if (!formData.location) errs.location = "Location is required";
//       }
//     }

//     return errs;
//   };

//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;

//     if (files) {
//       setFormData({ ...formData, [name]: files[0] });

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         if (name === 'brandLogo') setPreviewBrandLogo(reader.result);
//         if (name === 'profileImage') setPreviewProfileImage(reader.result);
//       };
//       reader.readAsDataURL(files[0]);
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   // const handleSendOTP = () => {
//   //   setOtpSent(true);
//   //   setTimer(30);
//   // };

//   const handleSendOTP = () => {
//     if (email) {
//       setOtpSent(true);
//       setTimer(30);
//       toast.success(`OTP sent to ${formData.email}`);
//     } else {
//       toast.error('Please enter email or mobile');
//     }
//   };

//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   const errs = validate();
//   //   setErrors(errs);
//   //   if (Object.keys(errs).length === 0) {
//   //     console.log("Form submitted:", formData);
//   //     alert("Form Submitted Successfully!");
//   //   }
//   // };


//   const handleVerifyOTP = () => {
//     if (formData.otp === '123456') {
//       toast.success('Login successful!');
//       setTimeout(() => {
//         navigate('/home'); // ✅ Redirects to Home page
//       }, 1000); // Delay to show toast message
//     } else {
//       toast.error('Invalid OTP');
//     }
//   };



//   const navigate= useNavigate();

//   return (
//     <div className="flex h-screen">
//       <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: `url(${sampleImage})` }} />
//       {/* <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 overflow-y-auto"> */}
//       <div className="w-full md:w-1/2 flex flex-col items-center p-8 overflow-y-auto scroll-smooth">

//         <img src={logo} alt="Logo" className="w-24 mb-4" />
//         <h2 className="text-3xl font-bold text-gray-800 mb-4">
//           {authMode === 'login' ? `${role === 'brand' ? 'Brand' : 'Influencer'} Login` : `${role === 'brand' ? 'Brand' : 'Influencer'} Registration`}
//         </h2>
//         <p className="text-sm text-gray-500 mb-6">
//           {authMode === 'login' ? 'Login using OTP' : 'Create a new account'}
//         </p>

//         <form onSubmit={handleVerifyOTP} className="w-full max-w-md space-y-4">
//           {authMode === 'register' && (
//             <>
//               <div>
//                 <label htmlFor="fullName">Full Name</label>
//                 <input id="fullName" type="text" name="fullName" className={inputClass} onChange={handleInputChange} />
//                 {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
//               </div>

//               <div>
//                 <label htmlFor="email">Email</label>
//                 <input id="email" type="email" name="email" className={inputClass} onChange={handleInputChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {role === 'brand' ? (
//                 <>
//                   <div>
//                     <label htmlFor="brandName">Brand Name</label>
//                     <input id="brandName" type="text" name="brandName" className={inputClass} onChange={handleInputChange} />
//                     {errors.brandName && <p className="text-red-500 text-sm">{errors.brandName}</p>}
//                   </div>
//                   <div>
//                     <label htmlFor="website">Website Link</label>
//                     <input id="website" type="text" name="website" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="targetAudience">Target Audience</label>
//                     <input id="targetAudience" type="text" name="targetAudience" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="industry">Industry/Niche</label>
//                     <input id="industry" type="text" name="industry" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="brandLogo">Brand Logo (Image Upload)</label>
//                     <input id="brandLogo" type="file" name="brandLogo" accept="image/*" onChange={handleInputChange} />
//                     {previewBrandLogo && <img src={previewBrandLogo} alt="Preview" className="h-20 mt-2" />}
//                   </div>
//                   <div>
//                     <label htmlFor="brandDescription">Brand Description</label>
//                     <textarea id="brandDescription" name="brandDescription" className={inputClass} onChange={handleInputChange}></textarea>
//                   </div>
//                   <div>
//                     <label htmlFor="socialLinks">Social Media Links</label>
//                     <input id="socialLinks" type="text" name="socialLinks" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="mobile">Mobile Number</label>
//                     <input id="mobile" type="text" name="mobile" className={inputClass} onChange={handleInputChange} />
//                     {errors.mobile && <p className="text-red-500 text-sm">{errors.mobile}</p>}
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div>
//                     <label htmlFor="profileImage">Profile Image (Upload)</label>
//                     <input id="profileImage" type="file" name="profileImage" accept="image/*" onChange={handleInputChange} />
//                     {previewProfileImage && <img src={previewProfileImage} alt="Preview" className="h-20 mt-2" />}
//                   </div>
//                   <div>
//                     <label htmlFor="location">Location</label>
//                     <input id="location" type="text" name="location" className={inputClass} onChange={handleInputChange} />
//                     {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
//                   </div>
//                   <div>
//                     <label htmlFor="verifiedBadge">Verified Badge</label>
//                     <input id="verifiedBadge" type="text" name="verifiedBadge" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="platformLinks">Platform Links</label>
//                     <input id="platformLinks" type="text" name="platformLinks" className={inputClass} onChange={handleInputChange} />
//                   </div>
//                   <div>
//                     <label htmlFor="bio">Bio</label>
//                     <textarea id="bio" name="bio" className={inputClass} onChange={handleInputChange}></textarea>
//                   </div>
//                 </>
//               )}
//             </>
//           )}

//           {authMode === 'login' && (
//             <>
//               <div>
//                 <label htmlFor="email">Email or Mobile</label>
//                 <input id="email" type="text" name="email" className={inputClass} onChange={handleInputChange} />
//                 {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//               </div>

//               {!otpSent ? (
//                 <button type="button" onClick={handleSendOTP} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300">
//                   Send OTP
//                 </button>
//               ) : (
//                 <>
//                   <div>
//                     <label htmlFor="otp">Enter OTP</label>
//                     <input id="otp" type="text" name="otp" value={formData.otp || ''} onChange={handleInputChange} className={inputClass} />
//                   </div>
//                   <p className="text-sm text-gray-500">
//                     {timer > 0 ? `Resend OTP in ${timer}s` : (
//                       <span className="text-blue-500 cursor-pointer transition duration-300" onClick={handleSendOTP}>
//                         Resend OTP
//                       </span>
//                     )}
//                   </p>
//                 </>
//               )}
//             </>
//           )}

//           <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition duration-300">
//             {authMode === 'login' ? 'Login' : 'Register'}
            
//           </button>

//           <div className="mt-6">
      
//         <div className="flex items-center justify-center my-4">
//        <div className="h-px flex-1 bg-gray-300"></div>
//         <span className="px-3 text-gray-500 text-sm whitespace-nowrap">or sign in with</span>
//         <div className="h-px flex-1 bg-gray-300"></div>
//       </div>

//         <div className="flex justify-center space-x-4">
//           <button type="button" className="bg-white hover:bg-gray-100 text-gray-700 px-4 py-2 rounded shadow flex items-center space-x-2 border border-gray-300">
//             <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
//             <span className="text-sm">Google</span>
//           </button>
//           <button type="button" className="bg-[#0077B5] hover:bg-[#00669b] text-white px-4 py-2 rounded shadow flex items-center space-x-2">
//             <img src="https://www.svgrepo.com/show/448234/linkedin.svg" alt="LinkedIn" className="w-5 h-5" />
//             <span className="text-sm">LinkedIn</span>
//           </button>
//           <button type="button" className="bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 hover:opacity-90 text-white px-4 py-2 rounded shadow flex items-center space-x-2">
//             <img src="https://www.svgrepo.com/show/452229/instagram-1.svg" alt="Instagram" className="w-5 h-5" />
//             <span className="text-sm">Instagram</span>
//           </button>
//         </div>
//       </div>




//         </form>

//         <div className="mt-4 text-sm">
//           {authMode === 'login' ? (
//             <p>
//               Don’t have an account?{" "}
//               <button className="text-blue-600 underline" onClick={() => setAuthMode("register")}>Register</button>
//             </p>
//           ) : (
//             <p>
//               Already have an account?{" "}
//               <button className="text-blue-600 underline" onClick={() => setAuthMode("login")}>Login</button>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthPage;   





import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import {   useNavigate, useParams } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import logo from '../assets/logo1.png';
import sample from '../assets/sample1.jpg';

const mockUsers = [
  { email: 'brand1@example.com', otp: '111111', role: 'brand' },
  { email: 'influencer1@example.com', otp: '222222', role: 'influencer' },
  { email: 'brand2@example.com', otp: '333333', role: 'brand' },
];




const AuthPage = () => {
 

  const { role } = useParams();
  const [view, setView] = useState('login');
  const [userRole, setUserRole] = useState('brand');
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const navigate = useNavigate();
  


  const [brand, setBrand] = useState({
    fullName: '', email: '', brandName: '', website: '', audience: '',
    niche: '', logo: '', description: '', socialLinks: '', mobile: ''
  });

  const [influencer, setInfluencer] = useState({
    fullName: '', email: '', profileImage: '', location: '', verifiedBadge: '',
    platformLinks: '', bio: ''
  });

  useEffect(() => {
    if (role === 'influencer' || role === 'brand') {
      setUserRole(role);
      localStorage.setItem("login",true)
      setView('login');
    }
  }, [role]);

  const handleSendOtp = () => {
    if (!email.trim()) return toast.error('Please enter email');
    const matched = mockUsers.find((u) => u.email === email.trim());
    if (!matched) return toast.error('Email not registered');
    setOtpSent(true);
    toast.success('OTP sent (mock)');
  };

  const handleVerifyOtp = () => {
    setIsVerifying(true);
    const matchedUser = mockUsers.find(
      (u) => u.email === email.trim() && u.otp === otp.trim()
    );
    if (!otp.trim()) {
      toast.error('Enter OTP');
      setIsVerifying(false);
      return;
    }
    if (!matchedUser) {
      toast.error('Invalid OTP');
      setIsVerifying(false);
      return;
    }
    localStorage.setItem('user', JSON.stringify(matchedUser));
    toast.success('Login successful!');
    setTimeout(() => {
      navigate(`/${matchedUser.role === 'brand' ? 'BrandDash' : 'influencerprofile'}`,{replace:true});
    }, 1000);
  };

  const handleBrandRegister = (e) => {
    e.preventDefault();
    if (!brand.fullName || !brand.email || !brand.brandName) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Brand registered (mock)');
    setView('login');
  };

  const handleInfluencerRegister = (e) => {
    e.preventDefault();
    if (!influencer.fullName || !influencer.email || !influencer.bio) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Influencer registered (mock)');
    setView('login');
  };

  const handleSocialLogin = (platform) => {
    toast.success(`${platform} login (mock)`);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Image Section */}
      <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: `url(${sample})` }}></div>

      {/* Right Form Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <img src={logo} alt="Logo" className="h-16 mb-6" />

        <h2 className="text-2xl font-bold mb-2">
          {view === 'login'
            ? `${userRole === 'brand' ? 'Brand' : 'Influencer'} Login`
            : view === 'brand'
            ? 'Brand Registration'
            : 'Influencer Registration'}
        </h2>

        {view === 'login' && (
          <>
            <p className="text-gray-500 mb-4">Login using OTP</p>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or Mobile"
              className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded mb-4"
            />
            {!otpSent ? (
              <button
                onClick={handleSendOtp}
                className="w-full max-w-sm bg-blue-700 text-white py-2 rounded mb-2"
              >
                Send OTP
              </button>
            ) : (
              <>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded mb-4"
                />
                <button
                  onClick={handleVerifyOtp}
                  disabled={isVerifying}
                  className="w-full max-w-sm bg-green-600 text-white py-2 rounded mb-2"
                >
                  {isVerifying ? 'Verifying...' : 'Login'}
                </button>
              </>
            )}
            <div className="w-full max-w-sm flex items-center justify-between mt-4 mb-4">
              <hr className="flex-grow border-gray-300" />
              <span className="mx-2 text-gray-500">or sign in with</span>
              <hr className="flex-grow border-gray-300" />
            </div>
            <div className="flex gap-3 mb-4">
              <button
                onClick={() => handleSocialLogin('Google')}
                className="flex-1 bg-white border text-sm border-gray-300 px-4 py-2 rounded"
              >Google</button>
              <button
                onClick={() => handleSocialLogin('LinkedIn')}
                className="flex-1 bg-blue-800 text-white text-sm px-4 py-2 rounded"
              >LinkedIn</button>
              <button
                onClick={() => handleSocialLogin('Instagram')}
                className="flex-1 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white text-sm px-4 py-2 rounded"
              >Instagram</button>
            </div>
            <p className="text-sm">Don't have an account?{' '}
              <button
                onClick={() => setView(userRole === 'brand' ? 'brand' : 'influencer')}
                className="text-blue-600 hover:underline"
              >Register</button>
            </p>
          </>
        )}

        {view === 'brand' && (
          <form onSubmit={handleBrandRegister} className="space-y-3 w-full max-w-sm">
            <input placeholder="Full Name" value={brand.fullName} onChange={(e) => setBrand({ ...brand, fullName: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Email" value={brand.email} onChange={(e) => setBrand({ ...brand, email: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Brand Name" value={brand.brandName} onChange={(e) => setBrand({ ...brand, brandName: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Website Link" value={brand.website} onChange={(e) => setBrand({ ...brand, website: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Target Audience" value={brand.audience} onChange={(e) => setBrand({ ...brand, audience: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Industry/Niche" value={brand.niche} onChange={(e) => setBrand({ ...brand, niche: e.target.value })} className="w-full p-2 border rounded" />
            <input type="file" onChange={(e) => setBrand({ ...brand, logo: e.target.files[0] })} className="w-full p-2 border rounded" />
            <textarea placeholder="Brand Description" value={brand.description} onChange={(e) => setBrand({ ...brand, description: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Social Media Links" value={brand.socialLinks} onChange={(e) => setBrand({ ...brand, socialLinks: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Mobile Number" value={brand.mobile} onChange={(e) => setBrand({ ...brand, mobile: e.target.value })} className="w-full p-2 border rounded" />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Register</button>
            <button onClick={() => setView('login')} className="text-blue-600 text-sm mt-2">← Back to Login</button>
          </form>
        )}

        {view === 'influencer' && (
          <form onSubmit={handleInfluencerRegister} className="space-y-3 w-full max-w-sm">
            <input placeholder="Full Name" value={influencer.fullName} onChange={(e) => setInfluencer({ ...influencer, fullName: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Email" value={influencer.email} onChange={(e) => setInfluencer({ ...influencer, email: e.target.value })} className="w-full p-2 border rounded" />
            <input type="file" onChange={(e) => setInfluencer({ ...influencer, profileImage: e.target.files[0] })} className="w-full p-2 border rounded" />
            <input placeholder="Location" value={influencer.location} onChange={(e) => setInfluencer({ ...influencer, location: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Verified Badge" value={influencer.verifiedBadge} onChange={(e) => setInfluencer({ ...influencer, verifiedBadge: e.target.value })} className="w-full p-2 border rounded" />
            <input placeholder="Platform Links" value={influencer.platformLinks} onChange={(e) => setInfluencer({ ...influencer, platformLinks: e.target.value })} className="w-full p-2 border rounded" />
            <textarea placeholder="Bio" value={influencer.bio} onChange={(e) => setInfluencer({ ...influencer, bio: e.target.value })} className="w-full p-2 border rounded" />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Register</button>
            <button onClick={() => setView('login')} className="text-blue-600 text-sm mt-2">← Back to Login</button>
          </form>
        )}

        <ToastContainer />
      </div>
    </div>
  );
};

export default AuthPage;

