import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: '1',
    name: 'Amira Benali',
    role: 'Apex Member',
    text: 'Luxurya transformed my understanding of wellness. The seamless integration of gym, aqua, and salon under one roof is unparalleled in Algiers. Every visit feels like a retreat.',
    facility: 'Gym & Aqua',
    avatar: '/images/avatar-1.jpg',
  },
  {
    id: '2',
    name: 'Karim Hadj',
    role: 'Eternal Member',
    text: 'As someone who demands excellence in every aspect of life, Luxurya exceeds all expectations. The trainers are world-class, the facilities are immaculate, and the attention to detail is extraordinary.',
    facility: 'All Facilities',
    avatar: '/images/avatar-2.jpg',
  },
  {
    id: '3',
    name: 'Selma Merad',
    role: 'Vitality Member',
    text: 'The Salon at Luxurya is unlike anything else in Algeria. From the moment you step in, you are treated like royalty. My skin has never looked better, and I leave feeling renewed every single time.',
    facility: 'Salon',
    avatar: '/images/avatar-3.jpg',
  },
];

export default function TestimonialsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-obsidian">
      <div className="section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label-sans text-gold mb-4"
          >
            {t('testimonials.title')}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-ivory/60 text-sm max-w-xl mx-auto"
          >
            {t('testimonials.subtitle')}
          </motion.p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative p-8 border border-ivory/10 bg-void/50 hover:border-gold/20 transition-colors duration-500"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold/20 mb-6" />

              {/* Text */}
              <p className="text-ivory/80 text-sm leading-relaxed mb-8 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-gold/30"
                />
                <div>
                  <p className="text-ivory font-medium text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-gold text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Facility badge */}
              <div className="absolute top-8 right-8">
                <span className="label-sans text-[9px] text-dim border border-ivory/10 px-2 py-1">
                  {testimonial.facility}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
