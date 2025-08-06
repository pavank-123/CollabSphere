
import React from 'react'
import HeroSection from './HeroSection'
import FeaturesOverview from './FeaturesOverview';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import Faqs from './Faqs';
import PricingPlans from './PricingPlans';
import Footer from './Footer';
import InfluencerProfile from '../Pages/InfluencerProfile';
import BrandDashboard from '../Pages/BrandDashboard';


//import BuildProfile from './BuildProfile';

const Home = () => {
  return (
    <>
    <HeroSection />
    <FeaturesOverview />
    {/* <BuildProfile /> */}
       {/* <Login />    */}
       <HowItWorks />
      <Testimonials />
      <PricingPlans />
      <Faqs/>
      <Footer />
  <BrandDashboard />
      
      
    
    </>
  )
    
}

export default Home;