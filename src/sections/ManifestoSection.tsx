import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function ManifestoSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 lg:py-48 overflow-hidden"
    >
      {/* Background video/image */}
      <div className="absolute inset-0">
        <img
          src="/images/spa-water.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding text-center max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="heading-serif text-2xl md:text-3xl lg:text-5xl text-ivory leading-tight mb-8"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
        >
          {t('manifesto.title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-ivory/80 text-base md:text-lg lg:text-xl leading-relaxed mb-12"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          {t('manifesto.text')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link to="/memberships" className="btn-gold">
            {t('manifesto.cta')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
