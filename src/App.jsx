import React, { useEffect } from 'react';
import Home from './Pages/Home';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navvbar } from './components/Navvbar';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
// import { PortfolioSection } from './components/PortfolioSection';
import { AppStoreProjects } from './components/AppStoreProjects';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Navvbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/skills" element={<SkillsSection />} />
          {/* <Route path="/projects" element={<PortfolioSection />} /> */}
          <Route path="/projects" element={<AppStoreProjects />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
