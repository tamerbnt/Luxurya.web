import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Diamond, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingButtons() {
  const { t } = useTranslation();

  const whatsappNumber = '+213555123456';
  const whatsappMessage = encodeURIComponent('Hello Luxurya, I would like to know more about your services.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      {/* Book Now Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5, ease: 'backOut' }}
        className="fixed bottom-6 right-6 z-40"
      >
        <Link
          to="/book"
          className="flex items-center justify-center w-14 h-14 bg-gold text-void rounded-full shadow-gold-lg animate-pulse-gold hover:scale-110 transition-transform duration-300"
          title={t('floating.bookNow')}
        >
          <Diamond className="w-5 h-5" />
        </Link>
      </motion.div>

      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.3, duration: 0.5, ease: 'backOut' }}
        className="fixed bottom-24 right-6 z-40"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
          title={t('floating.whatsapp')}
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </motion.div>
    </>
  );
}
