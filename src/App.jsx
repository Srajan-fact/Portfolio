import { lazy, Suspense } from 'react';
import NavBar from './components/NavBar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactFooter from './components/sections/ContactFooter';

const Spline = lazy(() => import('@splinetool/react-spline'));

export default function App() {
  return (
    <>
      {/* ── Fixed Spline 3D background covering the ENTIRE viewport ── */}
      <div className="spline-global-bg">
        <Suspense fallback={null}>
          <Spline scene="/scene.splinecode" />
        </Suspense>
      </div>
      <div className="spline-global-overlay" />

      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactFooter />
      </main>
    </>
  );
}
