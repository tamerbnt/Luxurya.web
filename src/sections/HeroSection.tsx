import { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const { t } = useTranslation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      });
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const scrollToPillars = useCallback(() => {
    const el = document.getElementById('pillars');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const pillars = ['PREPARE', 'TRANSFORM', 'RENEW'];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void"
    >
      {/* Animated gold radial glow following mouse */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(ellipse at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(212, 175, 55, 0.12) 0%, transparent 55%)`,
        }}
      />

      {/* Central ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none">
        <div className="absolute inset-0 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Floating gold particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 3 === 0 ? 2 : 1,
              height: i % 3 === 0 ? 2 : 1,
              background: i % 4 === 0 ? 'rgba(212, 175, 55, 0.6)' : 'rgba(250, 249, 246, 0.15)',
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Fine horizontal gold line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[120px] md:-translate-y-[160px] w-24 md:w-32 h-[1px] bg-gold/40"
      />

      {/* Main content */}
      <div className="relative z-10 text-center section-padding max-w-5xl mx-auto">
        {/* Welcome label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="label-sans text-gold/80 mb-8 tracking-[0.35em] text-[11px]"
        >
          {t('hero.welcome')}
        </motion.p>

        {/* LUXURYA — elegant large typography with shimmer */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="mb-4"
        >
          <span
            className="block font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.15em] leading-none"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #E8C670 30%, #FAF9F6 50%, #E8C670 70%, #D4AF37 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))',
            }}
          >
            LUXURYA
          </span>
        </motion.h1>

        {/* Animated shimmer line under name */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="w-48 md:w-64 h-[1px] mx-auto mb-8 overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, transparent, #D4AF37, #E8C670, #D4AF37, transparent)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s ease-in-out infinite',
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-serif text-base md:text-lg lg:text-xl tracking-[0.4em] text-ivory/60 mb-3"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="label-sans text-dim tracking-[0.2em] text-[10px] mb-16"
        >
          {t('brand.subtitle')}
        </motion.p>

        {/* Rotating pillars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex items-center justify-center gap-3 md:gap-6 mb-20"
        >
          {pillars.map((word, index) => (
            <motion.span
              key={word}
              className="font-serif text-xs md:text-sm tracking-[0.25em] text-gold/70"
              animate={{
                opacity: [0.25, 0.9, 0.25],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 1,
                ease: 'easeInOut',
              }}
            >
              {word}
              {index < pillars.length - 1 && (
                <span className="ml-3 md:ml-6 text-ivory/15">|</span>
              )}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/book" className="btn-gold">
            {t('hero.ctaBook')}
          </Link>
          <button
            type="button"
            onClick={scrollToPillars}
            className="btn-luxury"
          >
            {t('hero.ctaDiscover')}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToPillars}
      >
        <span className="label-sans text-[10px] text-dim tracking-[0.2em]">
          {t('hero.scrollPrompt')}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-4 h-4 text-gold/50" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent pointer-events-none" />
    </section>
  );
}
