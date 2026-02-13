import { useEffect } from 'react';
import './App.css';

// Sections
import HeroSection from './sections/HeroSection';
import ChallengeSection from './sections/ChallengeSection';
import InnovationSection from './sections/InnovationSection';
import BenefitsSection from './sections/BenefitsSection';
import ImpactSection from './sections/ImpactSection';
import StrategicSection from './sections/StrategicSection';
import FutureSection from './sections/FutureSection';
import ContactSection from './sections/ContactSection';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative bg-[#0B0F17]">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Sections */}
      <HeroSection />
      <ChallengeSection />
      <InnovationSection />
      <BenefitsSection />
      <ImpactSection />
      <StrategicSection />
      <FutureSection />
      <ContactSection />
    </main>
  );
}

export default App;
