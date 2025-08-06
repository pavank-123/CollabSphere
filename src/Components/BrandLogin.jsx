// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaFacebook, FaGoogle } from 'react-icons/fa';

// const BrandLogin = () => {
//   const navigate = useNavigate();
//   const [isSignUp, setIsSignUp] = useState(false);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     contactNumber: '',
//     companyName: '',
//     website: '',
//     industry: '',
//     socialLinks: ''
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(isSignUp ? 'Signing up:' : 'Logging in:', formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="max-w-md w-full bg-white p-8 rounded shadow">
//         <h2 className="text-2xl font-bold text-center mb-6">
//           {isSignUp ? 'Brand Sign Up' : 'Brand Login'}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {isSignUp ? (
//             <>
//               <input name="fullName" type="text" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-2 border rounded" required />
//               <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded" required />
//               <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full px-4 py-2 border rounded" required />
//               <input name="contactNumber" type="text" placeholder="Contact Number" value={formData.contactNumber} onChange={handleChange} className="w-full px-4 py-2 border rounded" />
//               <input name="companyName" type="text" placeholder="Company Name" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-2 border rounded" />
//               <input name="website" type="url" placeholder="Website" value={formData.website} onChange={handleChange} className="w-full px-4 py-2 border rounded" />
//               <input name="industry" type="text" placeholder="Industry/Niche" value={formData.industry} onChange={handleChange} className="w-full px-4 py-2 border rounded" />
//               <input name="socialLinks" type="text" placeholder="Social Media Links" value={formData.socialLinks} onChange={handleChange} className="w-full px-4 py-2 border rounded" />
//             </>
//           ) : (
//             <>
//               <input name="email" type="email" placeholder="Email or Username" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded" required />
//               <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full px-4 py-2 border rounded" required />
//               <div className="text-right text-sm text-blue-500 hover:underline cursor-pointer" onClick={() => alert('Forgot Password flow')}>
//                 Forgot Password?
//               </div>
//             </>
//           )}

//           <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
//             {isSignUp ? 'Sign Up' : 'Login'}
//           </button>

//           <div className="flex justify-between items-center text-sm mt-4">
//             <span>{isSignUp ? 'Already have an account?' : `Don't have an account?`}</span>
//             <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="text-blue-600 hover:underline">
//               {isSignUp ? 'Login' : 'Sign Up'}
//             </button>
//           </div>

//           <div className="mt-4 text-center text-sm text-gray-500">or</div>

//           <div className="flex gap-4 justify-center mt-4">
//             <button type="button" className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded">
//               <FaGoogle /> Google
//             </button>
//             <button type="button" className="flex items-center gap-2 px-4 py-2 bg-blue-800 text-white rounded">
//               <FaFacebook /> Facebook
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BrandLogin;



// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaGoogle, FaFacebookF } from "react-icons/fa";
// import brandImg from "../assets/pexels11.jpg"; // Replace with your image path

// const BrandAuth = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     contactNumber: "",
//     companyName: "",
//     website: "",
//     industry: "",
//     socialLinks: "",
//   });

//   const handleToggle = () => setIsLogin(!isLogin);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (isLogin) {
//       console.log("Login Data", formData.email, formData.password);
//     } else {
//       console.log("Signup Data", formData);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="flex w-full max-w-6xl bg-white shadow-xl rounded-lg overflow-hidden">
//         {/* Left Side Image */}
//         <div className="w-1/2 hidden md:block">
//           <img
//             src={brandImg}
//             alt="brand"
//             className="h-full w-full object-cover"
//           />
//         </div>

//         {/* Right Side Form */}
//         <div className="w-full md:w-1/2 p-8 md:p-12">
//           <h2 className="text-3xl font-bold mb-2 text-gray-800">
//             {isLogin ? "Welcome Back!" : "Create a Brand Account"}
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             {isLogin ? "Login to continue" : "Signup to collaborate with influencers"}
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             {!isLogin && (
//               <>
//                 <input
//                   type="text"
//                   name="fullName"
//                   placeholder="Full Name"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//                 <input
//                   type="text"
//                   name="contactNumber"
//                   placeholder="Contact Number"
//                   value={formData.contactNumber}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//                 <input
//                   type="text"
//                   name="companyName"
//                   placeholder="Company Name"
//                   value={formData.companyName}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//                 <input
//                   type="text"
//                   name="website"
//                   placeholder="Website"
//                   value={formData.website}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//                 <input
//                   type="text"
//                   name="industry"
//                   placeholder="Industry"
//                   value={formData.industry}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//                 <input
//                   type="text"
//                   name="socialLinks"
//                   placeholder="Social Media Links"
//                   value={formData.socialLinks}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border rounded-md"
//                 />
//               </>
//             )}
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-md"
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-md"
//             />
//             <button
//               type="submit"
//               className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
//             >
//               {isLogin ? "Login" : "Signup"}
//             </button>
//           </form>

//           {/* Social Logins */}
//           <div className="flex items-center justify-center gap-4 mt-4">
//             <button className="flex items-center px-4 py-2 border rounded-md hover:bg-gray-50">
//               <FaGoogle className="text-red-500 mr-2" /> Google
//             </button>
//             <button className="flex items-center px-4 py-2 border rounded-md hover:bg-gray-50">
//               <FaFacebookF className="text-blue-600 mr-2" /> Facebook
//             </button>
//           </div>

//           <p className="mt-6 text-sm text-center">
//             {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
//             <span
//               className="text-blue-600 cursor-pointer hover:underline"
//               onClick={handleToggle}
//             >
//               {isLogin ? "Signup here" : "Login here"}
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BrandAuth;






import React, { useState } from 'react';
import brandImg from "../assets/pexels11.jpg";
import '@fortawesome/fontawesome-free/css/all.min.css';

const BrandAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    companyName: '',
    mobileNumber: '',
    website: '',
    industry: '',
    contactNumber: '',
    brandLogo: '',
    aboutBrand: '',
    targetAudience: '',
    socialLinks: '',
    emailOrMobile: '',
    otp: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (isLogin) {
      if (!formData.emailOrMobile || !formData.otp) {
        alert('Please enter email/mobile and OTP');
        return;
      }
      alert('Login successful!');
    } else {
      const requiredFields = ['fullName', 'businessEmail', 'companyName', 'mobileNumber'];
      for (let field of requiredFields) {
        if (!formData[field]) {
          alert(`Please enter ${field}`);
          return;
        }
      }
      alert('Registration successful!');
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full bg-white">
      {/* Image Side */}
      <div className="md:w-1/2 w-full h-64 md:h-auto">
        <img
          src={brandImg}
          alt="Brand Visual"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Form Side */}
      <div className="md:w-1/2 w-full flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-center">
            {isLogin ? 'Brand Login' : 'Brand Registration'}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isLogin ? (
              <>
                <input
                  type="text"
                  name="emailOrMobile"
                  placeholder="Email or Mobile"
                  value={formData.emailOrMobile}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="otp"
                  placeholder="Enter OTP"
                  value={formData.otp}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <button
                  type="submit"
                  className="bg-black text-white p-2 rounded hover:bg-gray-800"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="email"
                  name="businessEmail"
                  placeholder="Business Email"
                  value={formData.businessEmail}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="companyName"
                  placeholder="Company Name"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="mobileNumber"
                  placeholder="Mobile Number"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="website"
                  placeholder="Website"
                  value={formData.website}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="industry"
                  placeholder="Industry/Niche"
                  value={formData.industry}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <label for ="brandLogo"> Brand logo</label>
                <input
                  type="file"
                  name="brandLogo"
                  
                  accept="image/*"
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <textarea
                  name="aboutBrand"
                  placeholder="About the Brand"
                  value={formData.aboutBrand}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="targetAudience"
                  placeholder="Target Audience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />
                <input
                  type="text"
                  name="socialLinks"
                  placeholder="Social Media Links"
                  value={formData.socialLinks}
                  onChange={handleChange}
                  className="p-2 border rounded"
                />

                <button
                  type="submit"
                  className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                  Register
                </button>
              </>
            )}
          </form>

          {/* Social Logins */}
          <div className="mt-4 flex flex-col gap-2">
            <button className="bg-white border p-2 rounded hover:bg-gray-100 text-black">
              <i className="fab fa-google mr-2"></i> Continue with Google
            </button>
            <button className="bg-blue-700 p-2 rounded text-white hover:bg-blue-800">
              <i className="fab fa-linkedin mr-2"></i> Continue with LinkedIn
            </button>
          </div>

          {/* Switch button */}
          <p className="text-center mt-4">
            {isLogin ? (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-blue-600 underline"
                >
                  Register here
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-blue-600 underline"
                >
                  Login here
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BrandAuth;
