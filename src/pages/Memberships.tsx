import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check, Crown, Star, Zap } from 'lucide-react';

const tiers = [
  {
    id: 'vitality',
    nameKey: 'memberships.tiers.vitality.name',
    descKey: 'memberships.tiers.vitality.description',
    featuresKey: 'memberships.tiers.vitality.features',
    price: '15,000',
    icon: Zap,
    popular: false,
    borderColor: 'border-ivory/10',
    accentColor: 'text-ivory',
  },
  {
    id: 'apex',
    nameKey: 'memberships.tiers.apex.name',
    descKey: 'memberships.tiers.apex.description',
    featuresKey: 'memberships.tiers.apex.features',
    price: '35,000',
    icon: Star,
    popular: true,
    borderColor: 'border-gold/40',
    accentColor: 'text-gold',
  },
  {
    id: 'eternal',
    nameKey: 'memberships.tiers.eternal.name',
    descKey: 'memberships.tiers.eternal.description',
    featuresKey: 'memberships.tiers.eternal.features',
    price: '75,000',
    icon: Crown,
    popular: false,
    borderColor: 'border-gold/20',
    accentColor: 'text-gold',
  },
];

export default function Memberships() {
  const { t } = useTranslation();
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const cardsInView = useInView(cardsRef, { once: true, margin: '-100px' });

  return (
    <div className="bg-void">
      {/* Hero */}
      <section ref={heroRef} className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="section-padding text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label-sans text-gold mb-4"
          >
            {t('memberships.title')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-serif text-3xl md:text-4xl lg:text-5xl text-ivory mb-6"
          >
            {t('memberships.subtitle')}
          </motion.h1>
        </div>
      </section>

      {/* Pricing Cards */}
      <section ref={cardsRef} className="pb-32 lg:pb-40">
        <div className="section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, index) => {
              const features = t(tier.featuresKey, { returnObjects: true }) as string[];
              const Icon = tier.icon;

              return (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  onMouseEnter={() => setHoveredTier(tier.id)}
                  onMouseLeave={() => setHoveredTier(null)}
                  className={`relative p-8 lg:p-10 border bg-obsidian transition-all duration-500 ${tier.borderColor} ${
                    hoveredTier === tier.id ? 'border-gold/60 -translate-y-2' : ''
                  }`}
                >
                  {/* Popular badge */}
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="label-sans text-[9px] bg-gold text-void px-4 py-1.5">
                        {t('memberships.popular')}
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-14 h-14 border flex items-center justify-center ${
                        tier.popular ? 'border-gold/40' : 'border-ivory/20'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${tier.popular ? 'text-gold' : 'text-ivory/60'}`}
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <h3
                    className={`heading-serif text-xl lg:text-2xl mb-2 text-center ${tier.accentColor}`}
                  >
                    {t(tier.nameKey)}
                  </h3>

                  {/* Description */}
                  <p className="text-ivory/60 text-sm text-center mb-6 min-h-[40px]">
                    {t(tier.descKey)}
                  </p>

                  {/* Price */}
                  <div className="text-center mb-8">
                    <span className="font-serif text-3xl lg:text-4xl text-ivory">
                      {tier.price}
                    </span>
                    <span className="text-dim text-sm ml-1">DZD</span>
                    <span className="text-dim text-xs ml-1">
                      {t('memberships.perMonth')}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-ivory/10 mb-8" />

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                            tier.popular ? 'text-gold' : 'text-ivory/40'
                          }`}
                        />
                        <span className="text-ivory/70 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to="/book"
                    className={`block text-center py-3 border text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                      tier.popular
                        ? 'bg-gold text-void border-gold hover:bg-gold-light'
                        : 'bg-transparent text-ivory border-ivory/30 hover:bg-ivory hover:text-void'
                    }`}
                  >
                    {t('memberships.cta')}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
