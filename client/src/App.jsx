import { useState, useEffect, useMemo } from 'react';
import NavigationSidebar from './components/NavigationSidebar';
import RightSidebar from './components/RightSidebar';
import ProfileHeader from './components/ProfileHeader';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Particles from './components/Particles';
import { AnimatePresence, motion } from 'framer-motion';

const TABS = ['Hero', 'About', 'Skills', 'Projects', 'Contact'];

function App() {
  const [activeTab, setActiveTab] = useState('Hero');

  const particleCount = useMemo(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
    if (window.innerWidth < 768) return 60;
    return 150;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey) {
        const idx = TABS.indexOf(activeTab);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          setActiveTab(TABS[(idx + 1) % TABS.length]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'Hero':     return <Hero setActiveTab={setActiveTab} />;
      case 'About':    return <About />;
      case 'Skills':   return <Skills />;
      case 'Projects': return <Projects />;
      case 'Contact':  return <Contact />;
      default:         return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300 relative flex flex-col selection:bg-teal-500 selection:text-white text-gray-900 dark:text-white"
      style={{ backgroundColor: 'var(--bg-primary, #f8f9fa)' }}
    >
      {/* Particles Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        <Particles
          particleColors={['#2dd4bf', '#14b8a6', '#0d9488']}
          particleCount={particleCount}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          particleHoverFactor={2}
          alphaParticles={false}
          disableRotation={false}
          className="w-full h-full"
        />
      </div>

      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-30 dark:opacity-20 z-[1]">
        <div className="absolute top-10 left-10 w-4 h-4 bg-teal-400 rounded-sm rotate-12" />
        <div className="absolute bottom-20 right-20 w-6 h-6 bg-teal-400 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-purple-400 rounded-sm -rotate-12" />
      </div>

      <NavigationSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <RightSidebar />

      {/* pt-16 on mobile keeps the fixed hamburger and theme toggle clear of
          the profile card; px-2 avoids stacking a third padding layer on
          narrow screens (main -> card -> section each used to add px-4). */}
      <main id="main-content" role="main" className="flex-1 relative flex flex-col pt-16 sm:pt-4 pb-8 px-2 sm:px-4 md:px-0 lg:px-8 z-10">
        <div className="w-full flex flex-col items-center">
          <div className="flex-shrink-0 w-full max-w-[280px] sm:max-w-[300px] md:max-w-[320px] mb-4 sm:mb-6">
            <ProfileHeader setActiveTab={setActiveTab} />
          </div>

          <div className="w-full max-w-4xl relative z-20 flex flex-col mb-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="bg-white dark:bg-surface-100 rounded-xl sm:rounded-2xl md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-gray-100 dark:border-gray-800 flex flex-col min-h-[400px] sm:min-h-[480px]"
              >
                <div className="flex-1 px-3 sm:px-6 md:px-10 py-6 sm:py-8 md:py-10">
                  {renderContent()}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
