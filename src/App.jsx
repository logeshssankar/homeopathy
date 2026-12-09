import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Treatments from "./components/Treatments.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import DoctorProfile from "./components/DoctorProfile.jsx";
import Booking from "./components/Booking.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";

import { BOOKING_CONDITIONS } from "./data/content.js";

const SECTION_MAP = {
  "/": "home",
  "/philosophy": "philosophy",
  "/treatments": "treatments",
  "/how-it-works": "how-it-works",
  "/doctor": "doctor",
  "/booking": "booking",
  "/stories": "stories",
  "/faq": "faq",
};

export default function App() {
  const [bookingCondition, setBookingCondition] = useState(
    BOOKING_CONDITIONS[0],
  );

  const location = useLocation();

  useEffect(() => {
    const sectionId = SECTION_MAP[location.pathname];

    if (sectionId === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    if (!sectionId) return;

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="scroll-mt-24">
          <Hero />
        </section>

        <section id="philosophy" className="scroll-mt-24">
          <Philosophy />
        </section>

        <section id="treatments" className="scroll-mt-24">
          <Treatments onConsult={setBookingCondition} />
        </section>

        <section id="how-it-works" className="scroll-mt-24">
          <HowItWorks />
        </section>

        <section id="doctor" className="scroll-mt-24">
          <DoctorProfile />
        </section>

        <section id="booking" className="scroll-mt-24">
          <Booking
            condition={bookingCondition}
            onConditionChange={setBookingCondition}
          />
        </section>

        <section id="stories" className="scroll-mt-24">
          <Testimonials />
        </section>

        <section id="faq" className="scroll-mt-24">
          <Faq />
        </section>
      </main>

      <Footer />
    </>
  );
}
