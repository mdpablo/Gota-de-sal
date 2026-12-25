import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Home, MapPin, Sparkles } from 'lucide-react';
import { SPA_SERVICES, type Language, type ServiceCategory, type SpaService } from '../data/spaData';
import { BotanicalDivider } from './BrandArtwork';
import './ExperiencesMenu.css';

interface ExperiencesMenuProps {
  lang: Language;
  onBookService: (serviceId: string, optionId?: string) => void;
}

export const ExperiencesMenu: React.FC<ExperiencesMenuProps> = ({ lang, onBookService }) => {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');

  const inHomeServices = SPA_SERVICES.filter((s) => s.category === 'in-home');
  const studioServices = SPA_SERVICES.filter((s) => s.category === 'studio');

  const renderCard = (service: SpaService) => (
    <article
      key={service.id}
      className={`menu-card ${service.featured ? 'menu-card--featured' : ''}`}
    >
      <div className="menu-card__header">
        <div>
          {service.featured && (
            <span className="menu-card__badge">
              <Sparkles size={12} />
              {lang === 'es' ? 'Recomendado' : 'Signature Pick'}
            </span>
          )}
          <h4 className="menu-card__name">{service.name[lang]}</h4>
          <p className="menu-card__sub">{service.subtitle[lang]}</p>
        </div>
      </div>

      <p className="menu-card__desc">{service.description[lang]}</p>

      <ul className="menu-card__highlights">
        {service.highlights[lang].map((item) => (
          <li key={item}>
            <Check size={14} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="menu-card__pricing">
        {service.options.map((opt) => (
          <div key={opt.id} className="menu-card__price-row">
            <span className="menu-card__duration">
              <Clock size={14} aria-hidden="true" />
              {opt.durationLabel}
            </span>
            <span className="menu-card__price">
              <strong>${opt.priceUsd}</strong>
              {opt.priceCrc && <span className="menu-card__crc"> / {opt.priceCrc}</span>}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-outline menu-card__cta"
        onClick={() => onBookService(service.id, service.options[0]?.id)}
      >
        {lang === 'es' ? 'Reservar este ritual' : 'Book this ritual'}
        <ArrowUpRight size={16} />
      </button>
    </article>
  );

  return (
    <section id="experiences" className="experiences reveal-on-scroll">
      <div className="container">
        <div className="experiences__header">
          <span className="eyebrow">
            {lang === 'es' ? 'Carta de Experiencias' : 'Menu of Experiences'}
          </span>
          <h2 className="section-heading">
            {lang === 'es' ? 'Masajes y Rituales de ' : 'Massage Therapy & '}
            <span className="script-accent">
              {lang === 'es' ? 'Bienestar' : 'Well-being'}
            </span>
          </h2>
          <p className="experiences__lead">
            {lang === 'es'
              ? 'Elige entre la comodidad de nuestro Spa a Domicilio o la atmósfera íntima de nuestro Studio y clínica de terapia holística.'
              : 'Choose between the serenity of our In-Home Spa or the intimate sanctuary of our holistic massage studio and clinic.'}
          </p>
          <BotanicalDivider />

          <div className="experiences__tabs" role="tablist" aria-label={lang === 'es' ? 'Filtrar experiencias' : 'Filter experiences'}>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`experiences__tab ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {lang === 'es' ? 'Todos los Rituales' : 'All Rituals'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'in-home'}
              className={`experiences__tab ${filter === 'in-home' ? 'is-active' : ''}`}
              onClick={() => setFilter('in-home')}
            >
              <Home size={15} />
              <span>In-Home Spa</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'studio'}
              className={`experiences__tab ${filter === 'studio' ? 'is-active' : ''}`}
              onClick={() => setFilter('studio')}
            >
              <Sparkles size={15} />
              <span>Studio</span>
            </button>
          </div>
        </div>

        {/* In-Home Spa Menu */}
        {(filter === 'all' || filter === 'in-home') && (
          <div className="menu-group">
            <div className="menu-group__head">
              <div>
                <span className="menu-group__kicker">
                  {lang === 'es' ? 'Terapia de Masaje a Domicilio' : 'Mobile Massage Therapy'}
                </span>
                <h3 className="menu-group__title">
                  {lang === 'es' ? 'EXPERIENCIA SPA A DOMICILIO' : 'IN-HOME SPA EXPERIENCE'}
                </h3>
              </div>
              <p className="menu-group__note">
                <MapPin size={15} aria-hidden="true" />
                <span>
                  {lang === 'es'
                    ? 'Para ubicaciones lejanas, puede aplicar un cargo adicional por desplazamiento.'
                    : 'An additional travel fee may apply for locations farther away.'}
                </span>
              </p>
            </div>
            <div className="menu-grid menu-grid--three">
              {inHomeServices.map(renderCard)}
            </div>
          </div>
        )}

        {/* Studio Menu */}
        {(filter === 'all' || filter === 'studio') && (
          <div className="menu-group">
            <div className="menu-group__head">
              <div>
                <span className="menu-group__kicker">
                  {lang === 'es' ? 'Sesiones en Clínica y Studio' : 'In-Studio Clinic Sessions'}
                </span>
                <h3 className="menu-group__title">
                  {lang === 'es' ? 'EXPERIENCIAS DE MASAJE EN ESTUDIO' : 'STUDIO MASSAGE EXPERIENCES'}
                </h3>
              </div>
              <p className="menu-group__note">
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {lang === 'es'
                    ? 'Servicio a domicilio disponible. Puede aplicarse un cargo adicional por desplazamiento.'
                    : 'Home Service Available · Additional Travel Fee May Apply'}
                </span>
              </p>
            </div>
            <div className="menu-grid menu-grid--two">
              {studioServices.map(renderCard)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
