import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
// import { PortfolioSection } from '../components/PortfolioSection';
import { AppStoreProjects } from '../components/AppStoreProjects';
import { ContactSection } from '../components/ContactSection';
import Ready from '../components/Ready';

function Home() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden selection:bg-[var(--color-brand-primary)] selection:text-white">
     
      
      <main className="flex flex-col w-full min-h-screen">
        <HeroSection />
        <ServicesSection />
        
        <AboutSection />
        <SkillsSection />
        {/* <PortfolioSection /> */}
        <AppStoreProjects />
        <Ready/>
        <ContactSection />
      </main>

    </div>
  )
}

export default Home;
