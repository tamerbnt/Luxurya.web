import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { submitLead } from '@/lib/supabase';
import { Check, Loader2, Send, User, Phone, Building2, Sparkles, Crown, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

type Facility = 'gym' | 'aqua' | 'salon' | '';
type Membership = 'vitality' | 'apex' | 'eternal' | '';

const facilities = [
  { value: 'gym', label: 'gym' },
  { value: 'aqua', label: 'aqua' },
  { value: 'salon', label: 'salon' },
] as const;

const services: Record<string, { value: string; label: string }[]> = {
  gym: [
    { value: 'personal_training', label: 'Personal Training' },
    { value: 'group_classes', label: 'Group Classes' },
    { value: 'strength_programming', label: 'Strength Programming' },
    { value: 'recovery', label: 'Recovery Sessions' },
  ],
  aqua: [
    { value: 'hydrotherapy', label: 'Hydrotherapy' },
    { value: 'aqua_fitness', label: 'Aqua Fitness' },
    { value: 'thermal', label: 'Thermal Experience' },
    { value: 'swimming', label: 'Swimming Coaching' },
  ],
  salon: [
    { value: 'hair', label: 'Hair Artistry' },
    { value: 'skin', label: 'Skin Rejuvenation' },
    { value: 'body', label: 'Body Contouring' },
    { value: 'bridal', label: 'Bridal Packages' },
  ],
};

const memberships = [
  { value: 'vitality', label: 'Vitality', icon: Sparkles },
  { value: 'apex', label: 'Apex', icon: Crown },
  { value: 'eternal', label: 'Eternal', icon: Crown },
] as const;

export default function BookNow() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const formInView = useInView(formRef, { once: true, margin: '-100px' });

  const [facility, setFacility] = useState<Facility>('');
  const [service, setService] = useState('');
  const [membership, setMembership] = useState<Membership>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!facility) newErrors.facility = t('booking.form.required');
    if (!fullName.trim()) newErrors.fullName = t('booking.form.required');
    if (!phone.trim()) {
      newErrors.phone = t('booking.form.required');
    } else if (!/^[+]?[0-9\s-]{8,}$/.test(phone)) {
      newErrors.phone = t('booking.form.invalidPhone');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitLead({
        full_name: fullName.trim(),
        phone: phone.trim(),
        facility: facility || 'general',
        service: service || undefined,
        membership_type: membership || undefined,
        message: message.trim() || undefined,
      });
      setIsSuccess(true);
      toast.success(t('booking.form.success'));
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentServices = facility ? services[facility] || [] : [];

  if (isSuccess) {
    return (
      <div className="bg-void min-h-screen">
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="section-padding text-center max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="w-20 h-20 border border-gold/40 flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-gold" />
              </div>
              <h2 className="heading-serif text-2xl md:text-3xl text-ivory mb-4">
                {t('booking.title')}
              </h2>
              <p className="text-ivory/70 leading-relaxed">
                {t('booking.form.success')}
              </p>
            </motion.div>
            <motion.a
              href="https://wa.me/+213555123456"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="btn-gold inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Chat on WhatsApp
            </motion.a>
          </div>
        </section>
      </div>
    );
  }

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
            {t('nav.bookNow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-serif text-3xl md:text-4xl lg:text-5xl text-ivory mb-6"
          >
            {t('booking.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-ivory/60"
          >
            {t('booking.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section ref={formRef} className="pb-32 lg:pb-40">
        <div className="section-padding">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={formInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto"
          >
            {/* Facility Selection */}
            <div className="mb-10">
              <label className="label-sans text-gold mb-4 block">
                {t('booking.form.facility')}
              </label>
              <div className="grid grid-cols-3 gap-4">
                {facilities.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => {
                      setFacility(f.value as Facility);
                      setService('');
                      setMembership('');
                    }}
                    className={`p-6 border text-center transition-all duration-300 ${
                      facility === f.value
                        ? 'border-gold bg-gold/10'
                        : 'border-ivory/10 hover:border-ivory/30'
                    }`}
                  >
                    <Building2
                      className={`w-6 h-6 mx-auto mb-2 ${
                        facility === f.value ? 'text-gold' : 'text-ivory/40'
                      }`}
                    />
                    <span
                      className={`label-sans text-[10px] ${
                        facility === f.value ? 'text-gold' : 'text-ivory/60'
                      }`}
                    >
                      {t(`booking.facilities.${f.label}`)}
                    </span>
                  </button>
                ))}
              </div>
              {errors.facility && (
                <p className="text-red-400 text-xs mt-2">{errors.facility}</p>
              )}
            </div>

            {/* Service Selection */}
            {facility && currentServices.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-10"
              >
                <label className="label-sans text-gold mb-4 block">
                  {t('booking.form.service')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {currentServices.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setService(s.value)}
                      className={`p-4 border text-left transition-all duration-300 ${
                        service === s.value
                          ? 'border-gold bg-gold/10'
                          : 'border-ivory/10 hover:border-ivory/30'
                      }`}
                    >
                      <span
                        className={`text-sm ${
                          service === s.value ? 'text-gold' : 'text-ivory/60'
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Membership Selection */}
            <div className="mb-10">
              <label className="label-sans text-gold mb-4 block">
                {t('booking.form.membership')}
              </label>
              <div className="grid grid-cols-3 gap-4">
                {memberships.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMembership(m.value as Membership)}
                      className={`p-6 border text-center transition-all duration-300 ${
                        membership === m.value
                          ? 'border-gold bg-gold/10'
                          : 'border-ivory/10 hover:border-ivory/30'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 mx-auto mb-2 ${
                          membership === m.value ? 'text-gold' : 'text-ivory/40'
                        }`}
                      />
                      <span
                        className={`label-sans text-[10px] ${
                          membership === m.value ? 'text-gold' : 'text-ivory/60'
                        }`}
                      >
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-[1px] bg-ivory/10 mb-10" />

            {/* Full Name */}
            <div className="mb-6">
              <label className="label-sans text-gold mb-3 flex items-center gap-2">
                <User className="w-3 h-3" />
                {t('booking.form.fullName')}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t('booking.form.fullNamePlaceholder')}
                className={`w-full bg-transparent border px-4 py-3 text-ivory text-sm placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-300 ${
                  errors.fullName ? 'border-red-400' : 'border-ivory/20'
                }`}
              />
              {errors.fullName && (
                <p className="text-red-400 text-xs mt-2">{errors.fullName}</p>
              )}
            </div>

            {/* Phone */}
            <div className="mb-6">
              <label className="label-sans text-gold mb-3 flex items-center gap-2">
                <Phone className="w-3 h-3" />
                {t('booking.form.phone')}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('booking.form.phonePlaceholder')}
                className={`w-full bg-transparent border px-4 py-3 text-ivory text-sm placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-300 ${
                  errors.phone ? 'border-red-400' : 'border-ivory/20'
                }`}
              />
              {errors.phone && (
                <p className="text-red-400 text-xs mt-2">{errors.phone}</p>
              )}
            </div>

            {/* Message */}
            <div className="mb-10">
              <label className="label-sans text-gold mb-3 flex items-center gap-2">
                <MessageSquare className="w-3 h-3" />
                {t('booking.form.message')}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('booking.form.messagePlaceholder')}
                rows={4}
                className="w-full bg-transparent border border-ivory/20 px-4 py-3 text-ivory text-sm placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-gold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t('booking.form.submitting')}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {t('booking.form.submit')}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
