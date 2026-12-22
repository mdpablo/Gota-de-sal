import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Compass, Pause, Play, Sparkles } from 'lucide-react';
import { CONTACT_INFO, SPATIAL_SCENES, type Language } from '../data/spaData';
import { FibonacciBotanical, SpiralDropletLogo } from './BrandArtwork';
import './SpatialShowcase.css';

interface SpatialShowcaseProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
}

export const SpatialShowcase: React.FC<SpatialShowcaseProps> = ({ lang, onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLowPower, setIsLowPower] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const pointerStartX = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const total = SPATIAL_SCENES.length;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checkPower = () => {
      const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
      setIsLowPower(reducedMotion.matches || lowCores);
    };
    checkPower();
    reducedMotion.addEventListener('change', checkPower);
    return () => reducedMotion.removeEventListener('change', checkPower);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!autoOrbit || isLowPower || isDragging) return;
    const timer = window.setInterval(goNext, 5200);
    return () => window.clearInterval(timer);
  }, [autoOrbit, isLowPower, isDragging, goNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    pointerStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging && pointerStartX.current !== null) {
      setDragOffset(e.clientX - pointerStartX.current);
      return;
    }

    if (isLowPower || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragOffset < -46) {
      goNext();
    } else if (dragOffset > 46) {
      goPrev();
    }
    pointerStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handlePointerLeave = () => {
    if (isDragging) {
      handlePointerUp();
    }
    setTilt({ rx: 0, ry: 0 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const activeScene = SPATIAL_SCENES[activeIndex];

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="home" className="hero">
      {/* Background Fibonacci Botanical Watermark */}
      <div className="hero__botanical-bg" aria-hidden="true">
        <FibonacciBotanical className="hero__botanical-svg" />
      </div>

      <div className="container hero__grid">
        {/* Editorial Intro Column */}
        <div className="hero__intro">
          <div className="hero__emblem-row">
            <SpiralDropletLogo size={50} variant="white-medallion" />
            <div>
              <span className="eyebrow">{CONTACT_INFO.tagline}</span>
            </div>
          </div>

          <h1 className="hero__title">
            Gota de Sal
            <span className="hero__title-script">Experiencia Spa</span>
          </h1>

          <p className="hero__lead">
            {lang === 'es'
              ? 'Un refugio sensorial en armonía con el ritmo natural del océano. Explora nuestros ambientes y rituales en 3D—en tu hogar o en nuestro estudio.'
              : 'A sensory sanctuary attuned to the quiet rhythm of the sea. Explore our spatial spa environments and treatments—in your home or at our studio.'}
          </p>

          <div className="hero__actions">
            <a href="#book" className="btn btn-primary">
              {lang === 'es' ? 'Reservar Experiencia' : 'Book Experience'}
              <ArrowRight size={16} />
            </a>
            <a href="#experiences" className="btn btn-outline">
              {lang === 'es' ? 'Ver Menú de Rituales' : 'View Ritual Menu'}
            </a>
          </div>

          <div className="hero__pills" aria-label={lang === 'es' ? 'Aspectos destacados' : 'Highlights'}>
            <span className="hero__pill">
              <Sparkles size={14} />
              {lang === 'es' ? 'Spa a Domicilio y Estudio' : 'In-Home & Studio Spa'}
            </span>
            <span className="hero__pill">
              <Compass size={14} />
              {lang === 'es' ? 'Desliza para explorar en 3D' : 'Swipe to explore in 3D'}
            </span>
          </div>
        </div>

        {/* Interactive 3D Spatial Showcase */}
        <div className="spatial">
          <div className="spatial__topbar">
            <span className="spatial__label">
              {lang === 'es' ? 'Exploración Espacial' : 'Spatial Sanctuary'}
            </span>
            <div className="spatial__controls-top">
              {!isLowPower && (
                <button
                  type="button"
                  className="spatial__mini-btn"
                  onClick={() => setAutoOrbit((prev) => !prev)}
                  aria-label={
                    autoOrbit
                      ? lang === 'es'
                        ? 'Pausar rotación automática'
                        : 'Pause auto rotation'
                      : lang === 'es'
                        ? 'Activar rotación automática'
                        : 'Play auto rotation'
                  }
                >
                  {autoOrbit ? <Pause size={14} /> : <Play size={14} />}
                  <span>
                    {autoOrbit
                      ? lang === 'es'
                        ? 'Pausar'
                        : 'Pause'
                      : lang === 'es'
                        ? 'Recorrer'
                        : 'Auto-Tour'}
                  </span>
                </button>
              )}
              <button
                type="button"
                className="spatial__mini-btn"
                onClick={() => setIsLowPower((prev) => !prev)}
                aria-pressed={!isLowPower}
              >
                {isLowPower ? '2D' : '3D'}
              </button>
            </div>
          </div>

          {isLowPower ? (
            /* Graceful low-power / reduced-motion horizontal scroll-snap carousel */
            <ul
              className="spatial__fallback-scroller"
              tabIndex={0}
              aria-label={lang === 'es' ? 'Galería de ambientes de spa' : 'Spa environments gallery'}
            >
              {SPATIAL_SCENES.map((scene, idx) => (
                <li key={scene.id} className="spatial__fallback-slide">
                  <article className="spatial-card spatial-card--flat">
                    <img
                      src={scene.image}
                      alt={scene.imageAlt[lang]}
                      className="spatial-card__img"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="spatial-card__scrim" />
                    <div className="spatial-card__content">
                      <span className="spatial-card__eyebrow">{scene.eyebrow[lang]}</span>
                      <h2 className="spatial-card__title">{scene.title[lang]}</h2>
                      <p className="spatial-card__script">{scene.scriptTag}</p>
                      <div className="spatial-card__meta">
                        <span>{scene.durationBadge}</span>
                        <span>{scene.priceBadge}</span>
                      </div>
                      {scene.linkedServiceId && (
                        <button
                          type="button"
                          className="spatial-card__btn"
                          onClick={() => onSelectService(scene.linkedServiceId!)}
                        >
                          {lang === 'es' ? 'Reservar este ritual' : 'Book this ritual'}
                          <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            /* Hardware-accelerated 3D Spatial Perspective Stage */
            <div
              ref={stageRef}
              className={`spatial__stage ${isDragging ? 'is-dragging' : ''}`}
              role="region"
              aria-roledescription="3D carousel"
              aria-label={lang === 'es' ? 'Escenas interactivas 3D de Gota de Sal' : 'Interactive 3D scenes of Gota de Sal'}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerLeave}
            >
              <div
                className="spatial__world"
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                }}
              >
                {SPATIAL_SCENES.map((scene, index) => {
                  const offset = getRelativeOffset(index);
                  const dragFraction = dragOffset / 240;
                  const visualOffset = offset + dragFraction;
                  const absOffset = Math.abs(visualOffset);
                  const isActive = index === activeIndex;

                  const translateX = visualOffset * 58; // percentage of card width
                  const translateZ = -absOffset * 135;
                  const rotateY = visualOffset * -24;
                  const scale = Math.max(0.76, 1 - absOffset * 0.12);
                  const opacity = Math.max(0.28, 1 - absOffset * 0.42);
                  const zIndex = 20 - Math.round(absOffset * 5);

                  return (
                    <article
                      key={scene.id}
                      className={`spatial-card ${isActive ? 'spatial-card--active' : ''}`}
                      style={{
                        transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, 1)`,
                        opacity,
                        zIndex,
                      }}
                      onClick={() => {
                        if (!isActive && Math.abs(dragOffset) < 10) {
                          setActiveIndex(index);
                        }
                      }}
                      aria-hidden={!isActive}
                    >
                      <img
                        src={scene.image}
                        alt={scene.imageAlt[lang]}
                        className="spatial-card__img"
                        draggable={false}
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                      <div className="spatial-card__scrim" />
                      <div className="spatial-card__badge-row">
                        <span className="spatial-card__pill">{scene.durationBadge}</span>
                        <span className="spatial-card__pill spatial-card__pill--gold">{scene.priceBadge}</span>
                      </div>
                      <div className="spatial-card__content">
                        <span className="spatial-card__eyebrow">{scene.eyebrow[lang]}</span>
                        <h2 className="spatial-card__title">{scene.title[lang]}</h2>
                        <p className="spatial-card__script">{scene.scriptTag}</p>
                        <p className="spatial-card__desc">{scene.description[lang]}</p>
                        {scene.linkedServiceId && (
                          <button
                            type="button"
                            className="spatial-card__btn"
                            tabIndex={isActive ? 0 : -1}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectService(scene.linkedServiceId!);
                            }}
                          >
                            {lang === 'es' ? 'Elegir este ritual' : 'Select this ritual'}
                            <ArrowRight size={15} />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Spatial Navigation Bar */}
          {!isLowPower && (
            <div className="spatial__nav">
              <button
                type="button"
                className="spatial__arrow"
                onClick={goPrev}
                aria-label={lang === 'es' ? 'Escena anterior' : 'Previous scene'}
              >
                <ChevronLeft size={20} />
              </button>

              <div className="spatial__dots" role="tablist" aria-label={lang === 'es' ? 'Seleccionar escena' : 'Select scene'}>
                {SPATIAL_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={scene.title[lang]}
                    className={`spatial__dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="spatial__arrow"
                onClick={goNext}
                aria-label={lang === 'es' ? 'Siguiente escena' : 'Next scene'}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          <p className="spatial__caption" aria-live="polite">
            <strong>{activeScene.title[lang]}</strong> — {activeScene.description[lang]}
          </p>
        </div>
      </div>
    </section>
  );
};
