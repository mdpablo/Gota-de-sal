import React, { useEffect, useState } from 'react';
import type { Language } from './data/spaData';
import { Navbar } from './components/Navbar';
import { SpatialShowcase } from './components/SpatialShowcase';
import { ExperiencesMenu } from './components/ExperiencesMenu';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'experiences', 'book', 'contact'] as const;

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('es');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleBookService = (serviceId: string, optionId?: string) => {
    setSelectedServiceId(serviceId);
    setSelectedOptionId(optionId ?? null);
    const bookEl = document.getElementById('book');
    bookEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        {lang === 'es' ? 'Ir al contenido principal' : 'Skip to main content'}
      </a>

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        activeSection={activeSection}
      />

      <main id="main-content">
        <SpatialShowcase lang={lang} onSelectService={handleBookService} />
        <ExperiencesMenu lang={lang} onBookService={handleBookService} />
        <BookingSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          selectedOptionId={selectedOptionId}
        />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default App;
