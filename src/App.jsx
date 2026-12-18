import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProkerShowcase from './components/ProkerShowcase';
import TimelineSection from './components/TimelineSection';
import SquadProfile from './components/SquadProfile';
import GuestbookSection from './components/GuestbookSection';
import SplashScreen from './components/SplashScreen';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-kkn-bg text-kkn-text selection:bg-kkn-accent/30 selection:text-kkn-text relative">
      <SplashScreen />
      <ParticleBackground />
      <Navbar />
      <main>
        <HeroSection />
        <ProkerShowcase />
        <TimelineSection />
        <SquadProfile />
        <GuestbookSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
