
// import React from 'react';
// import sample from '../assets/sample1.jpg';
// import logo from '../assets/logo1.png';
// import {useNavigate} from  'react-router-dom';

// const navigate = useNavigate();

//  const handlejoinclick = (role)=>{
//   navigate(`/auth/${role}`);

//  };
 



// const HeroSection = () => {
//   return (
//     <section className="relative h-[90vh] bg-cover bg-center bg-no-repeat"
//      style={{ backgroundImage: `url(${sample})` }}>


//        <div className="absolute top-4 left-10 z-10">
//         <img src={logo} alt="Logo" className="h-20 w-auto" />
//       </div> 

      

//       <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
//         <div className="text-center px-4 md:px-8 max-w-3xl">
//           <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
//             Connect Brands & Influencers
//           </h1>
//           <p className="text-lg md:text-xl text-gray-200 mb-6">
//             Grow together through deals, collaboration, and creativity.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg text-lg"
//              onClick={() => handlejoinclick('brand')}     >
//               Join as Brand
//             </button>
//             <button className="bg-white text-gray-800 hover:bg-gray-200 px-6 py-3 rounded-lg text-lg"
//               onClick={( ()=> handlejoinclick('inflencer'))}      >
//               Join as Influencer
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


// ✅ Corrected HeroSection.jsx with useNavigate
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import sample from '../assets/sample1.jpg';
// import logo from '../assets/logo1.png';
// import BrandLogin from './BrandLogin';
// import LoginBoth from './LoginBoth';

// const HeroSection = () => {
//   const navigate = useNavigate();

  

//   return (
//     <section
//       className="relative h-[100vh] bg-cover bg-center bg-no-repeat"
//       style={{ backgroundImage: `url(${sample})` }}
//     >
//       <div className="absolute top-4 left-10 z-10">
//         <img src={logo} alt="Logo" className="h-20 w-auto" />
//       </div>

//       <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
//         <div className="text-center px-4 md:px-8 max-w-3xl">
//           <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
//             Connect Brands & Influencers
//           </h1>
//           <p className="text-lg md:text-xl text-gray-200 mb-6">
//             Grow together through deals, collaboration, and creativity.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button
//               //onClick={() => handleJoin('brand')}
//               onClick={() => navigate('/auth/brand')}
//               className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg text-lg"
//             >
//               Join as Brand
//             </button>
//             <button
//               //onClick={() => handleJoin('influencer')}
//               onClick={() => navigate('/auth/influencer')}
//               className="bg-white text-gray-800 hover:bg-gray-200 px-6 py-3 rounded-lg text-lg"
//             >
//               Join as Influencer
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import sample from '../assets/sample1.jpg';
import logo from '../assets/logo1.png';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative h-[100vh] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${sample})` }}
    >
      {/* Logo top-left */}
      <div className="absolute top-6 left-10 z-20">
        <img src={logo} alt="Logo" className="h-20 w-auto" />
      </div>

      {/* Overlay + Content */}
      <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
        <div className="text-center px-6 md:px-10 max-w-3xl animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Connect Brands & Influencers
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Grow together through deals, collaboration, and creativity.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate('/auth/brand')}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg text-lg shadow-md transition"
            >
              Join as Brand
            </button>
            <button
              onClick={() => navigate('/auth/influencer')}
              className="bg-white text-gray-800 hover:bg-gray-200 px-8 py-3 rounded-lg text-lg shadow-md transition"
            >
              Join as Influencer
            </button>
          </div>
        </div>
      </div>
    </section> 
  );
};

export default HeroSection;


