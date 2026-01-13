import React from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HeroSection from './components/sections/HeroSection';
import PhilosophySection from './components/sections/PhilosophySection';
import PricingSection from './components/sections/PricingSection';
import CTASection from './components/sections/CTASection';
import './styles/global.css';
import EducaStandardSection from './components/sections/EducaStandardSection';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <EducaStandardSection/>
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
