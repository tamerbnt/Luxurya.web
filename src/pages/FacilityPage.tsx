import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check, ArrowRight, Star } from 'lucide-react';

interface FacilityService {
  name: string;
  description: string;
}

interface FacilityPageProps {
  titleKey: string;
  subtitleKey: string;
  descriptionKey: string;
  image: string;
  featuresKey: string;
  services: FacilityService[];
  accentColor: string;
  borderColor: string;
}

export default function FacilityPage({
  titleKey,
  subtitleKey,
  descriptionKey,
  image,
  featuresKey,
  services,
  accentColor,
}: FacilityPageProps) {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const heroInView = useInView(heroRef, { once: true });
  const featuresInView = useInView(featuresRef, { once: true, margin: '-100px' });
  const servicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  const features = t(featuresKey, { returnObjects: true }) as string[];

  return (
    <div className="bg-void">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={image} alt={t(titleKey)} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 section-padding py-32 w-full">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="label-sans mb-4"
              style={{ color: accentColor }}
            >
              {t(subtitleKey)}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-serif text-4xl md:text-5xl lg:text-7xl text-ivory mb-6"
            >
              {t(titleKey)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-ivory/70 text-base md:text-lg leading-relaxed mb-8 max-w-xl"
            >
              {t(descriptionKey)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/book"
                className="btn-gold inline-flex items-center gap-2"
              >
                {t('facilities.cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/book" className="btn-luxury">
                {t('facilities.book')}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section ref={featuresRef} className="py-24 lg:py-32">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="label-sans text-gold mb-4">
                {t('facilities.features')}
              </p>
              <h2 className="heading-serif text-2xl md:text-3xl text-ivory mb-8">
                {t(titleKey)}
              </h2>
              <ul className="space-y-4">
                {features.map((feature: string, index: number) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={featuresInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="w-5 h-5 border flex items-center justify-center mt-0.5 flex-shrink-0"
                      style={{ borderColor: accentColor }}
                    >
                      <Check className="w-3 h-3" style={{ color: accentColor }} />
                    </div>
                    <span className="text-ivory/80 text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src={image}
                alt={t(titleKey)}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div
                className="absolute inset-0 border"
                style={{ borderColor: `${accentColor}30` }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section ref={servicesRef} className="py-24 lg:py-32 bg-obsidian">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="label-sans text-gold mb-4">
              {t('facilities.services')}
            </p>
            <h2 className="heading-serif text-2xl md:text-3xl text-ivory">
              {t(titleKey)}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group p-8 border border-ivory/10 hover:border-gold/30 bg-void/50 transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 border flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: `${accentColor}40` }}
                  >
                    <Star className="w-4 h-4" style={{ color: accentColor }} />
                  </div>
                  <div>
                    <h3 className="text-ivory font-medium mb-2 group-hover:text-gold transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-ivory/60 text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="section-padding text-center"
        >
          <h2 className="heading-serif text-2xl md:text-3xl lg:text-4xl text-ivory mb-6">
            {t('manifesto.cta')}
          </h2>
          <p className="text-ivory/60 mb-8 max-w-lg mx-auto">
            Experience the pinnacle of wellness at Luxurya. Your journey begins with a single step.
          </p>
          <Link to="/book" className="btn-gold inline-flex items-center gap-2">
            {t('nav.bookNow')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
