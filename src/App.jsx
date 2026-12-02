import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import Footer from './components/Footer';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import About from './sections/About';
import Achievements from './sections/Achievements';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Research from './sections/Research';
import SemesterResults from './sections/SemesterResults';
import Skills from './sections/Skills';
import { getNextTheme } from './utils/portfolioHelpers';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6]
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main>
          <Hero theme={theme} />
          <About />
          <Education />
          <Research />
          <Projects />
          <Skills />
          <Achievements />
          <SemesterResults />
          <Certificates />
          <Contact />
        </main>

        <Footer />

        {showBackToTop ? (
          <button
            type="button"
            className="back-to-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </MotionConfig>
  );
}
