import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import ParticleCanvas from '@/components/effects/ParticleCanvas';
import Preloader from './Preloader';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Preloader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
          <ParticleCanvas />
          <Header />

          <AnimatePresence mode="wait">
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="relative z-10 min-h-screen"
            >
              <Outlet />
            </motion.main>
          </AnimatePresence>

          <Footer />
          <FloatingButtons />
        </>
      )}
    </>
  );
}
