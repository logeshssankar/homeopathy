import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Philosophy from './components/Philosophy.jsx';
import Treatments from './components/Treatments.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import DoctorProfile from './components/DoctorProfile.jsx';
import Booking from './components/Booking.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import FloatingChat from './components/FloatingChat.jsx';
import { BOOKING_CONDITIONS } from './data/content.js';

export default function App() {
  const [bookingCondition, setBookingCondition] = useState(BOOKING_CONDITIONS[0]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Treatments onConsult={setBookingCondition} />
        <HowItWorks />
        <DoctorProfile />
        <Booking condition={bookingCondition} onConditionChange={setBookingCondition} />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      {/* <FloatingChat /> */}
    </>
  );
}
