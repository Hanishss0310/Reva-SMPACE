import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
// import ChiefGuest from './ChiefGuest';
import KeyHighlights from './Keyhighlights';
import Researchtracks from './Researchtracks';
import DatesAndRegistration from './Datesandregistration';
import SDGSection from './Sdgsection';
import VenueSection from './Venuesection';
import Footer from './Footer';

function HomeIndex() {
  return (
    <div style={{ fontFamily: "Poppins, sans-serif" }}>
      <Navbar />
      
      {/* The IDs here are the exact targets your Navbar is looking for 
        to execute the smooth scrolling function.
      */}
      <div id="home">
        <HeroSection />
      </div>

      {/* Matches: "/#about-section" */}
      <div id="about-section">
        <AboutSection />
      </div>

      {/* Matches: "/#chief-guest" (if you update your Navbar to use a hash link for this) */}
      {/* <div id="chief-guest">
        <ChiefGuest />
      </div> */}

      <div id="highlights">
        <KeyHighlights />
      </div>

      {/* Matches: "/#research-section" */}
      <div id="research-section">
        <Researchtracks />
      </div>

      <div id="registration">
        <DatesAndRegistration />
      </div>

      <div id="sdg">
        <SDGSection />
      </div>

     {/* <Venue /> */}

<div id="contact-section">
  <VenueSection />
</div>
      
      <Footer />
    </div>
  );
}

export default HomeIndex;