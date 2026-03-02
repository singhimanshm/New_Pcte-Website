import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ScrollToTop from './components/ScrollToTop';

// Main Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admission from './pages/Admission';
import Placements from './pages/Placements';
import Contact from './pages/Contact';
import LifeAtPCTE from './pages/LifeAtPCTE';
import Enquire from './pages/Enquire';
import PhotoTour from './pages/PhotoTour';
import Brochure from './pages/Brochure';

// About Pages
import AboutUs from './pages/about/AboutUs';
import NIRF from './pages/about/NIRF';
import IKS from './pages/about/IKS';
import ICMR from './pages/about/ICMR';
import BHMCTICMR from './pages/about/BHMCT-ICMR';
import WhyPCTE from './pages/about/WhyPCTE';
import TrustMembers from './pages/about/TrustMembers';
import AdvisoryBoard from './pages/about/AdvisoryBoard';
import ApprovalLetters from './pages/about/ApprovalLetters';
import Committees from './pages/about/Committees';
import Grievance from './pages/about/Grievance';
import Disclosure from './pages/about/Disclosure';
import ECell from './pages/about/ECell';
import Transportation from './pages/about/Transportation';
import Hostels from './pages/about/Hostels';
import Collaborations from './pages/about/Collaborations';
import Directions from './pages/about/Directions';

import CourseDetail from './pages/CourseDetail';

// Admission Pages
import ApplyNow from './pages/admission/ApplyNow';
import Pay from './pages/admission/Pay';
import Scholarship from './pages/admission/Scholarship';

// Contact Pages
import ContactDetails from './pages/contact/ContactDetails';
import Map from './pages/contact/Map';

// Life at PCTE Pages
import Stars from './pages/life/Stars';
import Debate from './pages/life/Debate';
import TeachingAbroad from './pages/life/TeachingAbroad';

// Research Pages
import Research from './pages/Research';
import EngineeringTechnology from './pages/research/EngineeringTechnology';
import PunjabCollege from './pages/research/PunjabCollege';
import GroupOfInstitutes from './pages/research/GroupOfInstitutes';

// Infrastructure Pages
import HMBlock from './pages/infrastructure/HMBlock';
import ETBlock from './pages/infrastructure/ETBlock';
import MTBlock from './pages/infrastructure/MTBlock';
import PharmacyBlock from './pages/infrastructure/PharmacyBlock';
import OutdoorSports from './pages/infrastructure/OutdoorSports';
import Campus1 from './pages/infrastructure/Campus1';
import Canteen from './pages/infrastructure/Canteen';
import FacultyListing from './pages/FacultyListing';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/life-at-pcte" element={<LifeAtPCTE />} />
          <Route path="/enquire" element={<Enquire />} />
          <Route path="/photo-tour" element={<PhotoTour />} />
          <Route path="/brochure" element={<Brochure />} />

          {/* Research Routes */}
          <Route path="/research" element={<Research />} />
          <Route path="/research/engineering-technology" element={<EngineeringTechnology />} />
          <Route path="/research/punjab-college" element={<PunjabCollege />} />
          <Route path="/research/group-of-institutes" element={<GroupOfInstitutes />} />

          {/* Infrastructure Routes */}
          <Route path="/infrastructure/hm-block" element={<HMBlock />} />
          <Route path="/infrastructure/et-block" element={<ETBlock />} />
          <Route path="/infrastructure/mt-block" element={<MTBlock />} />
          <Route path="/infrastructure/pharmacy-block" element={<PharmacyBlock />} />
          <Route path="/infrastructure/outdoor-sports" element={<OutdoorSports />} />
          <Route path="/infrastructure/campus-1" element={<Campus1 />} />
          <Route path="/infrastructure/canteen" element={<Canteen />} />

          {/* About Routes */}
          <Route path="/about/us" element={<AboutUs />} />
          <Route path="/about/nirf" element={<NIRF />} />
          <Route path="/about/iks" element={<IKS />} />
          <Route path="/about/icmr" element={<ICMR />} />
          <Route path="/about/bhmct-icmr" element={<BHMCTICMR />} />
          <Route path="/about/why-pcte" element={<WhyPCTE />} />
          <Route path="/about/trust-members" element={<TrustMembers />} />
          <Route path="/about/advisory-board" element={<AdvisoryBoard />} />
          <Route path="/about/approval-letters" element={<ApprovalLetters />} />
          <Route path="/about/committees" element={<Committees />} />
          <Route path="/about/grievance" element={<Grievance />} />
          <Route path="/about/disclosure" element={<Disclosure />} />
          <Route path="/about/e-cell" element={<ECell />} />
          <Route path="/about/transportation" element={<Transportation />} />
          <Route path="/about/hostels" element={<Hostels />} />
          <Route path="/about/collaborations" element={<Collaborations />} />
          <Route path="/about/directions" element={<Directions />} />

          {/* Dynamic Course Route */}
          <Route path="/courses/:category/:id" element={<CourseDetail />} />

          {/* Life at PCTE Routes */}
          <Route path="/life/stars" element={<Stars />} />
          <Route path="/life/debate" element={<Debate />} />
          <Route path="/life/teaching-abroad" element={<TeachingAbroad />} />

          {/* Admission Routes */}
          <Route path="/admission/apply" element={<ApplyNow />} />
          <Route path="/admission/pay" element={<Pay />} />
          <Route path="/admission/scholarship" element={<Scholarship />} />

          {/* Contact Routes */}
          <Route path="/contact/details" element={<ContactDetails />} />
          <Route path="/contact/map" element={<Map />} />

          {/* Faculty Routes */}
          <Route path="/faculty-profile/:department" element={<FacultyListing />} />

          {/* 404 - Redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
