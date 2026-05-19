import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';

const locations = [
  {
    id: 'main',
    name: 'Luxurya Main Center',
    address: '123 Boulevard Mohamed VI, Hydra, Algiers, Algeria',
    hours: 'Mon-Sun: 6:00 AM - 11:00 PM',
    phone: '+213 555 123 456',
    mapUrl: 'https://maps.google.com/?q=Hydra+Algiers+Algeria',
  },
  {
    id: 'aqua',
    name: 'Luxurya Aqua Center',
    address: '45 Rue Didouche Mourad, Belouizdad, Algiers, Algeria',
    hours: 'Mon-Sun: 7:00 AM - 10:00 PM',
    phone: '+213 555 789 012',
    mapUrl: 'https://maps.google.com/?q=Belouizdad+Algiers+Algeria',
  },
  {
    id: 'salon',
    name: 'Luxurya Salon & Spa',
    address: '78 Avenue Ali Khodja, El Biar, Algiers, Algeria',
    hours: 'Mon-Sat: 9:00 AM - 8:00 PM',
    phone: '+213 555 345 678',
    mapUrl: 'https://maps.google.com/?q=El+Biar+Algiers+Algeria',
  },
];

export default function LocationsPage() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const cardsInView = useInView(cardsRef, { once: true, margin: '-100px' });

  return (
    <div className="bg-void">
      {/* Hero */}
      <section ref={heroRef} className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0">
          <img
            src="/images/location-exterior.jpg"
            alt="Luxurya Locations"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 section-padding text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label-sans text-gold mb-4"
          >
            {t('locations.title')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-serif text-3xl md:text-4xl lg:text-5xl text-ivory mb-6"
          >
            {t('locations.subtitle')}
          </motion.h1>
        </div>
      </section>

      {/* Location Cards */}
      <section ref={cardsRef} className="pb-32 lg:pb-40">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 30 }}
                animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="p-8 border border-ivory/10 bg-obsidian hover:border-gold/30 transition-all duration-500"
              >
                <h3 className="heading-serif text-lg text-gold mb-6">
                  {location.name}
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <p className="label-sans text-[10px] text-dim mb-1">
                        {t('locations.address')}
                      </p>
                      <p className="text-ivory/80 text-sm">{location.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <p className="label-sans text-[10px] text-dim mb-1">
                        {t('locations.hours')}
                      </p>
                      <p className="text-ivory/80 text-sm">{location.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <p className="label-sans text-[10px] text-dim mb-1">
                        {t('locations.phone')}
                      </p>
                      <p className="text-ivory/80 text-sm">{location.phone}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold hover:text-void transition-all duration-300"
                >
                  {t('locations.directions')}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={cardsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 max-w-6xl mx-auto border border-ivory/10 overflow-hidden"
          >
            <div className="aspect-video bg-obsidian flex items-center justify-center relative">
              <img
                src="/images/location-exterior.jpg"
                alt="Luxurya Center"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-gold mx-auto mb-3" />
                  <p className="heading-serif text-xl text-ivory mb-2">
                    Luxurya
                  </p>
                  <p className="label-sans text-dim text-[10px]">
                    Algiers, Algeria
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
