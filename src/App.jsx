import { useState } from 'react'

import './App.css'
import Home from './Components/Home'
import BrandLogin from './Components/BrandLogin';

import { Routes, Route } from 'react-router-dom';
import InfluencerAuth from './Components/InfluencerLogin';
import LoginBoth from './Components/LoginBoth';
import AfterLoginHome from './Components/AfterLoginHome';
import InfluencerProfile from './Pages/InfluencerProfile';;
import CampaignDetailsModal from './Pages/CampaignDetailsModal';
import PrivacyPolicy from './Pages/Privacypolicy';
import TermsConditions from './Pages/TermsConditions';
import ScrollToTop from './Pages/ScrollToTop';
import RefundPolicy from './Pages/RefundPolicy';
import BrandDashboard from './Pages/BrandDashboard';
import IsAuth from './isAuth';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      {/* <Home /> */}
      <ScrollToTop />

      <Routes>

        <Route path="/" element={<Home />}   />
        
        <Route path="/auth/:role" element={<LoginBoth />} />

        <Route path="/AfterLoginHome" element={<AfterLoginHome/>} />
        <Route path="/influencerprofile" element={<InfluencerProfile/>} />
       
        <Route path="/BrandDash" element={ <IsAuth><BrandDashboard/></IsAuth>} />
        

        <Route path="/campaign" element={<CampaignDetailsModal/>} />
        <Route path="/privacy" element={<PrivacyPolicy/>} />

        <Route path='/terms' element={<TermsConditions/>} />
        <Route path='/refund' element={<RefundPolicy/>} />

      
      </Routes>
    </>
  )
}

export default App
