import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, type Language } from '../data/spaData';
import { SpiralDropletLogo } from './BrandArtwork';
import './Footer.css';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <SpiralDropletLogo size={48} variant="white" />
            <div>
              <span className="footer__title">{CONTACT_INFO.brandName}</span>
              <span className="footer__sub">{CONTACT_INFO.brandSubtitle}</span>
            </div>
          </div>
          <p className="footer__tagline">{CONTACT_INFO.tagline}</p>
          <p className="footer__desc">
            {lang === 'es'
              ? 'Rituales de bienestar en estudio y a domicilio diseñados para restaurar tu equilibrio natural.'
              : 'Studio and in-home spa rituals crafted to restore your natural rhythm and stillness.'}
          </p>
        </div>

        <nav className="footer__col" aria-label={lang === 'es' ? 'Enlaces rápidos' : 'Quick links'}>
          <h4 className="footer__heading">{lang === 'es' ? 'Explorar' : 'Quick Links'}</h4>
          <ul className="footer__links">
            <li>
              <a href="#home">{lang === 'es' ? 'Inicio' : 'Home'}</a>
            </li>
            <li>
              <a href="#experiences">{lang === 'es' ? 'Experiencias' : 'Experiences'}</a>
            </li>
            <li>
              <a href="#book">{lang === 'es' ? 'Reservar' : 'Book'}</a>
            </li>
            <li>
              <a href="#contact">{lang === 'es' ? 'Contacto' : 'Contact'}</a>
            </li>
          </ul>
        </nav>

        <div className="footer__col">
          <h4 className="footer__heading">{lang === 'es' ? 'Contacto' : 'Contact'}</h4>
          <ul className="footer__links">
            <li>
              <a href={CONTACT_INFO.phoneHref} className="footer__contact-link">
                <Phone size={15} aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="footer__contact-link"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp · {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`} className="footer__contact-link">
                <Mail size={15} aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {CONTACT_INFO.brandName} — {CONTACT_INFO.brandSubtitle}.{' '}
          {lang === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}
        </p>
        <p className="footer__recipient">{CONTACT_INFO.recipientName}</p>
      </div>
    </footer>
  );
};
