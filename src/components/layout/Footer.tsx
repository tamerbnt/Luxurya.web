import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: t('nav.gym'), path: '/gym' },
    { label: t('nav.aqua'), path: '/aqua' },
    { label: t('nav.salon'), path: '/salon' },
    { label: t('nav.memberships'), path: '/memberships' },
    { label: t('nav.locations'), path: '/locations' },
    { label: t('nav.bookNow'), path: '/book' },
  ];

  const legalLinks = [
    { label: t('footer.links.privacy'), path: '#' },
    { label: t('footer.links.terms'), path: '#' },
    { label: t('footer.links.contact'), path: '#' },
    { label: t('footer.links.careers'), path: '#' },
  ];

  return (
    <footer className="bg-obsidian border-t border-gold/10">
      <div className="section-padding py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/images/LUXURYA-01.jpg"
                alt="Luxurya"
                className="h-12 w-auto object-contain invert brightness-0"
                style={{
                  filter: 'invert(1) brightness(1.2) sepia(1) saturate(3) hue-rotate(10deg)',
                }}
              />
            </Link>
            <p className="label-sans text-dim mb-4">{t('brand.tagline')}</p>
            <div className="flex items-center gap-2 text-dim text-sm mb-2">
              <MapPin className="w-4 h-4 text-gold" />
              <span>{t('footer.location')}</span>
            </div>
            <div className="flex items-center gap-2 text-dim text-sm mb-2">
              <Phone className="w-4 h-4 text-gold" />
              <span>+213 555 123 456</span>
            </div>
            <div className="flex items-center gap-2 text-dim text-sm">
              <Mail className="w-4 h-4 text-gold" />
              <span>hello@luxurya.dz</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-sans text-gold mb-6">{t('brand.name')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-ivory/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="label-sans text-gold mb-6">
              {t('footer.links.contact')}
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    className="text-sm text-ivory/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="label-sans text-gold mb-6">
              {t('footer.social')}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dim">
            {t('footer.copyright', { year: currentYear })}
          </p>
          <p className="text-xs text-dim">
            Crafted with excellence for Algiers
          </p>
        </div>
      </div>
    </footer>
  );
}
