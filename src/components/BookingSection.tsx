import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  SPA_SERVICES,
  TIME_SLOTS,
  type Language,
  type ServiceCategory,
} from '../data/spaData';
import { useAccessibleFormValidation } from '../lib/formValidation';
import { submitBooking, type BookingResult } from '../lib/submissions';
import { BotanicalDivider } from './BrandArtwork';
import './BookingSection.css';

interface BookingSectionProps {
  lang: Language;
  selectedServiceId: string | null;
  selectedOptionId: string | null;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  lang,
  selectedServiceId,
  selectedOptionId,
}) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);

  const [category, setCategory] = useState<ServiceCategory>('in-home');
  const [serviceId, setServiceId] = useState<string>('marea-serena');
  const [optionId, setOptionId] = useState<string>('marea-serena-60');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string>('10:30');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [locationNotes, setLocationNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [submitError, setSubmitError] = useState<BookingResult | null>(null);

  // Sync external selection from 3D showcase or service menu
  useEffect(() => {
    if (!selectedServiceId) return;
    const found = SPA_SERVICES.find((s) => s.id === selectedServiceId);
    if (!found) return;
    setCategory(found.category);
    setServiceId(found.id);
    const matchingOpt =
      found.options.find((o) => o.id === selectedOptionId) || found.options[0];
    if (matchingOpt) setOptionId(matchingOpt.id);
    setResult(null);
  }, [selectedServiceId, selectedOptionId]);

  const servicesInCategory = useMemo(
    () => SPA_SERVICES.filter((s) => s.category === category),
    [category]
  );

  const currentService = useMemo(
    () => servicesInCategory.find((s) => s.id === serviceId) || servicesInCategory[0],
    [servicesInCategory, serviceId]
  );

  const currentOption = useMemo(
    () =>
      currentService.options.find((o) => o.id === optionId) || currentService.options[0],
    [currentService, optionId]
  );

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    setCategory(nextCategory);
    const first = SPA_SERVICES.find((s) => s.category === nextCategory);
    if (first) {
      setServiceId(first.id);
      setOptionId(first.options[0].id);
    }
  };

  const handleServiceChange = (nextServiceId: string) => {
    setServiceId(nextServiceId);
    const found = SPA_SERVICES.find((s) => s.id === nextServiceId);
    if (found) {
      setOptionId(found.options[0].id);
    }
  };

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const priceDisplay = currentOption.priceCrc
    ? `$${currentOption.priceUsd} / ${currentOption.priceCrc}`
    : `$${currentOption.priceUsd}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    const response = await submitBooking({
      category,
      serviceId: currentService.id,
      serviceName: currentService.name,
      durationLabel: currentOption.durationLabel,
      priceDisplay,
      date,
      time,
      clientName: clientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      locationNotes: locationNotes.trim(),
      lang,
    });
    setSubmitting(false);
    if (response.status === 'failed') {
      setSubmitError(response);
      return;
    }
    setResult(response);
  };

  const resetBooking = () => {
    setResult(null);
    setSubmitError(null);
    setClientName('');
    setPhone('');
    setEmail('');
    setLocationNotes('');
    setDate('');
    formRef.current?.reset();
  };

  return (
    <section id="book" className="booking reveal-on-scroll">
      <div className="container">
        <div className="booking__header">
          <span className="eyebrow">
            {lang === 'es' ? 'Reserva tu Pausa' : 'Reserve Your Pause'}
          </span>
          <h2 className="section-heading">
            {lang === 'es' ? 'Agenda tu ' : 'Book Your '}
            <span className="script-accent">
              {lang === 'es' ? 'Experiencia' : 'Experience'}
            </span>
          </h2>
          <BotanicalDivider />
        </div>

        <div className="booking__layout">
          {/* Live Summary Card */}
          <aside className="booking__summary" aria-label={lang === 'es' ? 'Resumen de selección' : 'Selection summary'}>
            <span className="booking__summary-kicker">
              {category === 'in-home'
                ? lang === 'es'
                  ? 'Modalidad · Spa a Domicilio'
                  : 'Mode · In-Home Spa'
                : lang === 'es'
                  ? 'Modalidad · Estudio'
                  : 'Mode · Studio'}
            </span>
            <h3 className="booking__summary-title">{currentService.name}</h3>
            <p className="booking__summary-desc">{currentService.description[lang]}</p>

            <div className="booking__summary-meta">
              <div>
                <span className="booking__meta-label">
                  <Clock size={14} aria-hidden="true" />
                  {lang === 'es' ? 'Duración' : 'Duration'}
                </span>
                <strong>{currentOption.durationLabel}</strong>
              </div>
              <div>
                <span className="booking__meta-label">
                  <Sparkles size={14} aria-hidden="true" />
                  {lang === 'es' ? 'Inversión' : 'Investment'}
                </span>
                <strong>{priceDisplay}</strong>
              </div>
            </div>

            {category === 'in-home' && (
              <p className="booking__travel-note">
                {lang === 'es'
                  ? 'Incluye camilla, linos y aromaterapia. Puede aplicar tarifa de traslado para ubicaciones alejadas.'
                  : 'Includes spa table, linens & aromatherapy. A travel fee may apply for distant locations.'}
              </p>
            )}
          </aside>

          {/* Booking Form or Confirmation */}
          <div className="booking__card">
            {result ? (
              <div className="booking__confirm" role="status" aria-live="polite">
                <div
                  className={`booking__confirm-icon ${
                    result.status === 'needs-activation' ? 'booking__confirm-icon--warn' : ''
                  }`}
                >
                  {result.status === 'needs-activation' ? (
                    <AlertCircle size={38} />
                  ) : (
                    <CheckCircle2 size={38} />
                  )}
                </div>
                <span className="eyebrow">
                  {result.status === 'needs-activation'
                    ? lang === 'es'
                      ? 'Activación Pendiente'
                      : 'Activation Required'
                    : lang === 'es'
                      ? 'Reserva Enviada'
                      : 'Reservation Sent'}{' '}
                  · {result.referenceId}
                </span>
                <h3 className="booking__confirm-title">
                  {lang === 'es'
                    ? `Gracias, ${clientName}`
                    : `Thank you, ${clientName}`}
                </h3>
                {result.status === 'needs-activation' ? (
                  <p className="booking__confirm-text">
                    {lang === 'es'
                      ? `El servicio de correo envió un enlace de activación única a ${result.recipientEmail}. Una vez activado, las reservas y la copia al cliente se enviarán automáticamente. Mientras tanto, puedes confirmar ahora mismo por WhatsApp o correo:`
                      : `Our email relay sent a one-time activation link to ${result.recipientEmail}. Once activated, reservations and sender copies will deliver automatically. Meanwhile, send your booking right away via WhatsApp or email:`}
                  </p>
                ) : (
                  <p className="booking__confirm-text">
                    {lang === 'es'
                      ? `Tu reserva para ${currentService.name} (${currentOption.durationLabel}, ${priceDisplay}) el ${date} a las ${time} fue enviada a ${result.recipientEmail}, con una copia enviada a ${result.senderCopyEmail}.`
                      : `Your reservation for ${currentService.name} (${currentOption.durationLabel}, ${priceDisplay}) on ${date} at ${time} was sent to ${result.recipientEmail}, with a copy sent to ${result.senderCopyEmail}.`}
                  </p>
                )}

                <div className="booking__confirm-actions">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={17} />
                    {lang === 'es' ? 'Confirmar por WhatsApp' : 'Confirm via WhatsApp'}
                  </a>
                  <a href={result.mailtoUrl} className="btn btn-outline">
                    <Mail size={17} />
                    {lang === 'es' ? 'Abrir en tu app de correo' : 'Open in Email App'}
                  </a>
                </div>

                <button type="button" className="booking__reset-link" onClick={resetBooking}>
                  {lang === 'es' ? 'Hacer otra reserva' : 'Book another session'}
                </button>
              </div>
            ) : (
              <form ref={formRef} className="booking__form" onSubmit={handleSubmit} noValidate>
                {submitError && (
                  <div className="booking__alert" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <div>
                      <strong>
                        {lang === 'es'
                          ? 'No pudimos enviar el correo en este momento.'
                          : 'We could not send the reservation email right now.'}
                      </strong>
                      <p>
                        {lang === 'es'
                          ? 'Puedes intentarlo de nuevo o enviarla directamente por WhatsApp o correo:'
                          : 'Please try again, or send your reservation directly via WhatsApp or email:'}
                      </p>
                      <div className="booking__alert-links">
                        <a href={submitError.whatsappUrl} target="_blank" rel="noreferrer">
                          WhatsApp
                        </a>
                        <span>·</span>
                        <a href={submitError.mailtoUrl}>
                          {lang === 'es' ? 'Enviar por correo' : 'Send via Email'}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
                {/* Step 1: Category */}
                <fieldset className="booking__fieldset">
                  <legend className="field-label">
                    {lang === 'es' ? '1. Tipo de Experiencia' : '1. Experience Mode'}
                  </legend>
                  <div className="booking__mode-grid">
                    <button
                      type="button"
                      className={`booking__mode-btn ${category === 'in-home' ? 'is-selected' : ''}`}
                      onClick={() => handleCategoryChange('in-home')}
                      aria-pressed={category === 'in-home'}
                    >
                      <Home size={18} />
                      <span>
                        <strong>In-Home Spa</strong>
                        <small>{lang === 'es' ? 'En tu espacio' : 'At your location'}</small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`booking__mode-btn ${category === 'studio' ? 'is-selected' : ''}`}
                      onClick={() => handleCategoryChange('studio')}
                      aria-pressed={category === 'studio'}
                    >
                      <Sparkles size={18} />
                      <span>
                        <strong>Studio</strong>
                        <small>{lang === 'es' ? 'En nuestro estudio' : 'At our sanctuary'}</small>
                      </span>
                    </button>
                  </div>
                </fieldset>

                {/* Step 2: Service & Duration */}
                <div className="booking__row">
                  <div className="field-group">
                    <label htmlFor="booking-service" className="field-label">
                      {lang === 'es' ? '2. Servicio' : '2. Service'}
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      className="field-control"
                      value={currentService.id}
                      onChange={(e) => handleServiceChange(e.target.value)}
                      required
                    >
                      {servicesInCategory.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="booking-duration" className="field-label">
                      {lang === 'es' ? 'Duración y Tarifa' : 'Duration & Rate'}
                    </label>
                    <select
                      id="booking-duration"
                      name="duration"
                      className="field-control"
                      value={currentOption.id}
                      onChange={(e) => setOptionId(e.target.value)}
                      required
                    >
                      {currentService.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.durationLabel} — ${opt.priceUsd}
                          {opt.priceCrc ? ` / ${opt.priceCrc}` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Step 3: Preferred Date & Time */}
                <div className="booking__row">
                  <div className="field-group">
                    <label htmlFor="booking-date" className="field-label">
                      {lang === 'es' ? '3. Fecha Preferida' : '3. Preferred Date'}
                    </label>
                    <span id="booking-date-hint" className="field-hint">
                      {lang === 'es' ? 'Fecha a partir de hoy.' : 'Date from today onward.'}
                    </span>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      className="field-control"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      aria-describedby="booking-date-hint"
                      data-error="booking-date-error"
                    />
                    <div id="booking-date-error" className="field-error">
                      <span role="img" aria-label="Error">
                        <AlertCircle size={15} />
                      </span>
                      {lang === 'es'
                        ? 'Por favor selecciona una fecha válida para tu cita.'
                        : 'Please select a valid date for your session.'}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="booking-time" className="field-label">
                      {lang === 'es' ? 'Hora Preferida' : 'Preferred Time'}
                    </label>
                    <span id="booking-time-hint" className="field-hint">
                      {lang === 'es' ? 'Horario sujeto a confirmación.' : 'Time slot confirmed upon reply.'}
                    </span>
                    <select
                      id="booking-time"
                      name="time"
                      className="field-control"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      aria-describedby="booking-time-hint"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Step 4: Client Info */}
                <div className="booking__row">
                  <div className="field-group">
                    <label htmlFor="booking-name" className="field-label">
                      {lang === 'es' ? 'Nombre Completo' : 'Full Name'}
                    </label>
                    <span id="booking-name-hint" className="field-hint">
                      {lang === 'es' ? 'Nombre y apellido.' : 'Your first and last name.'}
                    </span>
                    <input
                      id="booking-name"
                      name="clientName"
                      type="text"
                      autoComplete="name"
                      minLength={2}
                      className="field-control"
                      placeholder={lang === 'es' ? 'Ej. Valeria Rojas' : 'e.g. Valeria Rojas'}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                      aria-describedby="booking-name-hint"
                      data-error="booking-name-error"
                    />
                    <div id="booking-name-error" className="field-error">
                      <span role="img" aria-label="Error">
                        <AlertCircle size={15} />
                      </span>
                      {lang === 'es'
                        ? 'Ingresa tu nombre completo (mínimo 2 caracteres).'
                        : 'Please enter your full name (at least 2 characters).'}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="booking-phone" className="field-label">
                      {lang === 'es' ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}
                    </label>
                    <span id="booking-phone-hint" className="field-hint">
                      {lang === 'es' ? 'Ej: +506 87316137' : 'e.g. +506 87316137'}
                    </span>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      pattern="[0-9+\-\s()]{8,20}"
                      className="field-control"
                      placeholder="+506 87316137"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      aria-describedby="booking-phone-hint"
                      data-error="booking-phone-error"
                    />
                    <div id="booking-phone-error" className="field-error">
                      <span role="img" aria-label="Error">
                        <AlertCircle size={15} />
                      </span>
                      {lang === 'es'
                        ? 'Ingresa un número de teléfono válido (al menos 8 dígitos).'
                        : 'Please enter a valid phone number (at least 8 digits).'}
                    </div>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="booking-email" className="field-label">
                    {lang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                  </label>
                  <span id="booking-email-hint" className="field-hint">
                    {lang === 'es' ? 'Formato: tu@correo.com' : 'Format: you@example.com'}
                  </span>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="field-control"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-describedby="booking-email-hint"
                    data-error="booking-email-error"
                  />
                  <div id="booking-email-error" className="field-error">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} />
                    </span>
                    {lang === 'es'
                      ? 'Ingresa un correo electrónico en el formato tu@correo.com.'
                      : 'Enter an email address in the format you@example.com.'}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="booking-notes" className="field-label">
                    {category === 'in-home'
                      ? lang === 'es'
                        ? 'Dirección / Ubicación y Notas'
                        : 'Address / Location & Notes'
                      : lang === 'es'
                        ? 'Notas o Preferencias (opcional)'
                        : 'Notes or Preferences (optional)'}
                  </label>
                  <span id="booking-notes-hint" className="field-hint">
                    {category === 'in-home'
                      ? lang === 'es'
                        ? 'Indica zona o dirección para calcular traslado y cualquier zona de tensión.'
                        : 'Share your neighborhood/address for travel planning and any focus areas.'
                      : lang === 'es'
                        ? 'Cuéntanos sobre alergias, presión preferida o zonas a enfocar.'
                        : 'Share any allergies, pressure preference, or focus areas.'}
                  </span>
                  <textarea
                    id="booking-notes"
                    name="locationNotes"
                    className="field-control"
                    required={category === 'in-home'}
                    aria-describedby="booking-notes-hint"
                    data-error="booking-notes-error"
                    placeholder={
                      category === 'in-home'
                        ? lang === 'es'
                          ? 'Ej. Escazú, condominio... Presión media-profunda en espalda.'
                          : 'e.g. Escazú, condo... Medium-deep pressure on upper back.'
                        : lang === 'es'
                          ? 'Ej. Prefiero aceites cítricos y enfoque en cuello y hombros.'
                          : 'e.g. Prefer warm citrus oils and focus on neck and shoulders.'
                    }
                    value={locationNotes}
                    onChange={(e) => setLocationNotes(e.target.value)}
                  />
                  <div id="booking-notes-error" className="field-error">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} />
                    </span>
                    {lang === 'es'
                      ? 'Para Spa a Domicilio, por favor indica tu ubicación o dirección.'
                      : 'For In-Home Spa, please provide your location or address.'}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary booking__submit"
                  disabled={submitting}
                >
                  <Calendar size={17} />
                  {submitting
                    ? lang === 'es'
                      ? 'Enviando solicitud...'
                      : 'Sending request...'
                    : lang === 'es'
                      ? 'Solicitar Reserva'
                      : 'Request Booking'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
