import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function SignatureSection() {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const letters = 'LUXURYA'.split('');

  return (
    <section
      ref={sectionRef}
      className="relative py-32 lg:py-48 bg-void overflow-hidden"
      onMouseDown={() => setIsFocused(true)}
      onMouseUp={() => setIsFocused(false)}
      onMouseLeave={() => setIsFocused(false)}
      onTouchStart={() => setIsFocused(true)}
      onTouchEnd={() => setIsFocused(false)}
    >
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 section-padding text-center">
        {/* Prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="label-sans text-dim mb-12"
        >
          {t('signature.prompt')}
        </motion.p>

        {/* Kinetic Wave Letters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center select-none cursor-pointer"
        >
          {letters.map((letter, index) => (
            <div
              key={index}
              className="relative inline-flex overflow-hidden"
              style={{
                fontSize: '12vw',
                fontFamily: "'Cinzel', serif",
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              {/* Left half */}
              <motion.span
                className="inline-block overflow-hidden"
                style={{
                  width: '50%',
                  color: isFocused ? '#D4AF37' : 'rgba(250, 249, 246, 0.3)',
                  textShadow: isFocused
                    ? '0 0 40px rgba(212, 175, 55, 0.5), 0 0 80px rgba(212, 175, 55, 0.2)'
                    : 'none',
                  transition: 'color 0.5s ease, text-shadow 0.5s ease',
                }}
                animate={
                  isFocused
                    ? { x: -4 }
                    : {
                        x: [0, -18, 0],
                      }
                }
                transition={
                  isFocused
                    ? { duration: 0.5, ease: [0.445, 0.05, 0.55, 0.95] }
                    : {
                        duration: 2,
                        delay: index * 0.15,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: [0.445, 0.05, 0.55, 0.95],
                      }
                }
              >
                <span className="inline-block" style={{ width: '2em', textAlign: 'center' }}>
                  {letter}
                </span>
              </motion.span>

              {/* Right half */}
              <motion.span
                className="inline-block overflow-hidden"
                style={{
                  width: '50%',
                  marginLeft: '-1em',
                  color: isFocused ? '#D4AF37' : 'rgba(250, 249, 246, 0.3)',
                  textShadow: isFocused
                    ? '0 0 40px rgba(212, 175, 55, 0.5), 0 0 80px rgba(212, 175, 55, 0.2)'
                    : 'none',
                  transition: 'color 0.5s ease, text-shadow 0.5s ease',
                }}
                animate={
                  isFocused
                    ? { x: 4 }
                    : {
                        x: [0, 18, 0],
                      }
                }
                transition={
                  isFocused
                    ? { duration: 0.5, ease: [0.445, 0.05, 0.55, 0.95] }
                    : {
                        duration: 2,
                        delay: index * 0.15,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: [0.445, 0.05, 0.55, 0.95],
                      }
                }
              >
                <span className="inline-block" style={{ width: '2em', textAlign: 'center', marginLeft: '-1em' }}>
                  {letter}
                </span>
              </motion.span>
            </div>
          ))}
        </motion.div>

        {/* Subtitle that appears on focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isFocused ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <p className="font-serif text-xl md:text-2xl text-gold tracking-[0.2em]">
            {t('signature.subtitle')}
          </p>
          <p className="label-sans text-dim mt-4">
            {t('signature.description')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
