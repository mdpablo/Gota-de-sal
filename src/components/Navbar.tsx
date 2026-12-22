import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO, type Language } from '../data/spaData';
import { SpiralDropletLogo } from './BrandArtwork';
import './Navbar.css';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'home', label: lang === 'es' ? 'Inicio' : 'Home' },
    { id: 'experiences', label: lang === 'es' ? 'Experiencias' : 'Experiences' },
    { id: 'book', label: lang === 'es' ? 'Reservar' : 'Book' },
    { id: 'contact', label: lang === 'es' ? 'Contacto' : 'Contact' },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Gota de Sal — Experiencia Spa">
          <SpiralDropletLogo size={40} variant="white-medallion" />
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">{CONTACT_INFO.brandName}</span>
            <span className="navbar__brand-sub">{CONTACT_INFO.brandSubtitle}</span>
          </div>
        </a>

        <nav className="navbar__desktop-nav" aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__lang-btn"
            onClick={onToggleLang}
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            <span className={lang === 'es' ? 'is-active' : ''}>ES</span>
            <span className="navbar__lang-sep" aria-hidden="true">/</span>
            <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
          </button>

          <a href="#book" className="btn btn-primary navbar__cta">
            {lang === 'es' ? 'Reservar' : 'Book Now'}
          </a>

          <button
            type="button"
            className="navbar__menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen
                ? lang === 'es'
                  ? 'Cerrar menú'
                  : 'Close menu'
                : lang === 'es'
                  ? 'Abrir menú'
                  : 'Open menu'
            }
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="container navbar__drawer-inner" aria-label={lang === 'es' ? 'Menú móvil' : 'Mobile menu'}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__drawer-link ${activeSection === item.id ? 'navbar__drawer-link--active' : ''}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <div className="navbar__drawer-tagline">{CONTACT_INFO.tagline}</div>
        </nav>
      </div>
    </header>
  );
};
