import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center gap-8"
          >
            {/* Logo */}
            <div className="relative">
              <img
                src="/images/LUXURYA-01.jpg"
                alt="Luxurya"
                className="w-32 h-auto object-contain invert brightness-0"
                style={{ filter: 'invert(1) brightness(1.2) sepia(1) saturate(3) hue-rotate(10deg)' }}
              />
            </div>

            {/* Brand name */}
            <h1
              className="font-serif text-3xl tracking-[0.3em] text-gold"
              style={{ textShadow: '0 0 30px rgba(212, 175, 55, 0.4)' }}
            >
              LUXURYA
            </h1>

            {/* Progress bar */}
            <div className="w-48 h-[1px] bg-ivory/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gold"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3, ease: 'linear' }}
              />
            </div>

            {/* Loading text */}
            <p className="label-sans text-dim text-[10px]">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
