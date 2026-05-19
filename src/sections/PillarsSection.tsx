import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

const pillars = [
  {
    id: 'gym',
    titleKey: 'pillars.gym.title',
    descKey: 'pillars.gym.description',
    ctaKey: 'pillars.gym.cta',
    image: '/images/gym-hero.jpg',
    path: '/gym',
    accent: 'border-gold/30',
  },
  {
    id: 'aqua',
    titleKey: 'pillars.aqua.title',
    descKey: 'pillars.aqua.description',
    ctaKey: 'pillars.aqua.cta',
    image: '/images/aqua-hero.jpg',
    path: '/aqua',
    accent: 'border-aqua-accent/30',
  },
  {
    id: 'salon',
    titleKey: 'pillars.salon.title',
    descKey: 'pillars.salon.description',
    ctaKey: 'pillars.salon.cta',
    image: '/images/salon-hero.jpg',
    path: '/salon',
    accent: 'border-rose-accent/30',
  },
];

export default function PillarsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-void"
    >
      {/* Section Header */}
      <div className="section-padding mb-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="label-sans text-gold mb-4"
        >
          {t('pillars.title')}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-serif text-2xl md:text-3xl lg:text-4xl text-ivory max-w-2xl mx-auto"
        >
          {t('pillars.subtitle')}
        </motion.h2>
      </div>

      {/* Pillar Cards */}
      <div className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Link to={pillar.path} className="group block relative h-[500px] lg:h-[600px] overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={pillar.image}
                    alt={t(pillar.titleKey)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <h3 className="heading-serif text-3xl lg:text-4xl text-ivory group-hover:text-gold transition-colors duration-300 mb-4">
                    {t(pillar.titleKey)}
                  </h3>
                  <p className="text-ivory/70 text-sm leading-relaxed mb-6 max-w-xs">
                    {t(pillar.descKey)}
                  </p>
                  <div className="flex items-center gap-2 text-gold">
                    <span className="label-sans text-[10px]">{t(pillar.ctaKey)}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Border */}
                <div className={`absolute inset-0 border ${pillar.accent} pointer-events-none`} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
