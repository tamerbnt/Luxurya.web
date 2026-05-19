import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { languages } from '@/i18n';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { t, currentLanguage, setLanguage, isRTL } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: t('nav.gym'), path: '/gym' },
    { label: t('nav.aqua'), path: '/aqua' },
    { label: t('nav.salon'), path: '/salon' },
    { label: t('nav.memberships'), path: '/memberships' },
    { label: t('nav.locations'), path: '/locations' },
  ];

  const currentLang = languages.find((l) => l.code === currentLanguage);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-elevated border-b border-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 z-10">
              <img
                src="/images/LUXURYA-01.jpg"
                alt="Luxurya"
                className="h-10 w-auto object-contain invert brightness-0"
                style={{
                  filter: 'invert(1) brightness(1.2) sepia(1) saturate(3) hue-rotate(10deg)',
                }}
              />
              <span className="font-serif text-lg tracking-[0.2em] text-ivory hidden sm:block">
                LUXURYA
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className={`hidden lg:flex items-center gap-8 ${
                isRTL ? 'flex-row-reverse' : ''
              }`}
            >
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`label-sans text-[11px] transition-colors duration-300 hover:text-gold ${
                    location.pathname === item.path
                      ? 'text-gold'
                      : 'text-ivory/70'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right side: Language + Book Now */}
            <div className="flex items-center gap-4">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 label-sans text-[11px] text-ivory/70 hover:text-gold transition-colors duration-300"
                >
                  {currentLang?.flag}
                  <ChevronDown className="w-3 h-3" />
                </button>

                <AnimatePresence>
                  {isLangOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsLangOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full right-0 mt-2 glass-elevated border border-gold/20 py-2 z-50 min-w-[100px]"
                      >
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setLanguage(lang.code);
                              setIsLangOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 label-sans text-[11px] transition-colors duration-200 hover:text-gold hover:bg-gold/5 ${
                              currentLanguage === lang.code
                                ? 'text-gold'
                                : 'text-ivory/70'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Book Now Button */}
              <Link
                to="/book"
                className="hidden sm:block btn-gold text-[10px] py-2.5 px-5"
              >
                {t('nav.bookNow')}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-ivory hover:text-gold transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className="font-serif text-2xl tracking-[0.2em] text-ivory hover:text-gold transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link to="/book" className="btn-gold mt-4">
                  {t('nav.bookNow')}
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
