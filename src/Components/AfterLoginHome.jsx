
import React from 'react'
import sample from '../assets/sample1.jpg'; 
import FeaturesOverview from './FeaturesOverview'
import HowItWorks from './HowItWorks'
import Testimonials from './Testimonials'
import PricingPlans from './PricingPlans'
import Faqs from './Faqs'
import Footer from './Footer'
import HomeNavbar from './HomeNavbar';

const AfterLoginHome = () => {
  return (
    <>
    <HomeNavbar />
    <section
          className="relative h-[100vh] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${sample})` }}
        >
          {/* Logo top-left */}
          {/* <div className="absolute top-6 left-10 z-20">
            <img src={logo} alt="Logo" className="h-20 w-auto" />
          </div> */}
    
          {/* Overlay + Content */}
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
            <div className="text-center px-6 md:px-10 max-w-3xl animate-fadeInUp">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                Connect Brands & Influencers
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Grow together through deals, collaboration, and creativity.
              </p>
    
             
            </div>
          </div>
        </section>

        <FeaturesOverview />
        <HowItWorks />
        <Testimonials />
        <PricingPlans />
        <Faqs />
        <Footer />


        </>

        
  )
}

export default AfterLoginHome