import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FareCalculator from './components/FareCalculator';
import PinHandshakeDemo from './components/PinHandshakeDemo';
import SafetySection from './components/SafetySection';
import PaymentSection from './components/PaymentSection';
import VehicleFleet from './components/VehicleFleet';
import DriverSection from './components/DriverSection';
import CoverageSection from './components/CoverageSection';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import BiometricModal from './components/BiometricModal';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalRole, setAuthModalRole] = useState('RIDER');
  const [lang, setLang] = useState('en');

  const handleOpenAuth = (role = 'RIDER') => {
    setAuthModalRole(role);
    setAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setAuthModalOpen(false);
  };

  const handleScrollToFares = () => {
    document.getElementById('fares')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f7f8f3] text-[#0e302a] selection:bg-[#c5f36b] selection:text-[#0e302a] flex flex-col font-sans">
      {/* Top sticky navigation */}
      <Navbar onOpenAuth={handleOpenAuth} lang={lang} setLang={setLang} />

      {/* Main landing contents */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenAuth={handleOpenAuth}
          onScrollToFares={handleScrollToFares}
          lang={lang}
        />

        {/* 2. Interactive Ride Booking & Live Fare Calculator */}
        <FareCalculator onOpenAuth={handleOpenAuth} lang={lang} />

        {/* 3. Cryptographic 4-Digit PIN Handshake Interactive Simulator */}
        <PinHandshakeDemo lang={lang} />

        {/* 4. Safety & Biometric Architecture Deep Dive (AWS 95%, Vetting, Integrity) */}
        <SafetySection onOpenAuth={handleOpenAuth} lang={lang} />

        {/* 5. Cameroon Payment Rails & Zero Haggling */}
        <PaymentSection lang={lang} />

        {/* 6. Vehicle Fleet Tiers (TeboMoto & TeboCar) */}
        <VehicleFleet lang={lang} />

        {/* 7. Driver Partner Recruitment Hub */}
        <DriverSection onOpenAuth={handleOpenAuth} lang={lang} />

        {/* 8. Cameroon Cities & Hubs Coverage */}
        <CoverageSection lang={lang} />

        {/* 9. Testimonials & Social Proof */}
        <Testimonials lang={lang} />

        {/* 10. Frequently Asked Questions */}
        <FaqSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer onOpenAuth={handleOpenAuth} lang={lang} />

      {/* Biometric Verification Modal */}
      {authModalOpen && (
        <BiometricModal
          initialRole={authModalRole}
          onClose={handleCloseAuth}
          lang={lang}
        />
      )}
    </div>
  );
}
