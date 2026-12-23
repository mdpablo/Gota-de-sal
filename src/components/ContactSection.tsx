import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_INFO, type Language } from '../data/spaData';
import { useAccessibleFormValidation } from '../lib/formValidation';
import { submitContactMessage, type ContactResult } from '../lib/submissions';
import { BotanicalDivider, FibonacciBotanical } from './BrandArtwork';
import './ContactSection.css';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  useAccessibleFormValidation(formRef);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  const [submitError, setSubmitError] = useState<ContactResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSending(true);
    setSubmitError(null);
    const res = await submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSending(false);
    if (res.status === 'failed') {
      setSubmitError(res);
      return;
    }
    setResult(res);
  };

  const resetForm = () => {
    setResult(null);
    setSubmitError(null);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    formRef.current?.reset();
  };

  return (
    <section id="contact" className="contact reveal-on-scroll">
      <div className="contact__botanical" aria-hidden="true">
        <FibonacciBotanical />
      </div>

      <div className="container contact__container">
        <div className="contact__header">
          <span className="eyebrow">
            {lang === 'es' ? 'Conexión Directa' : 'Direct Connection'}
          </span>
          <h2 className="section-heading">
            {lang === 'es' ? 'Conecta con tu ' : 'Connect with Your '}
            <span className="script-accent">
              {lang === 'es' ? 'Terapeuta' : 'Therapist'}
            </span>
          </h2>
          <BotanicalDivider />
        </div>

        <div className="contact__grid">
          {/* Contact Details Panel */}
          <div className="contact__info-card">
            <span className="eyebrow">
              {lang === 'es' ? 'Atención Personalizada' : 'Personal Concierge'}
            </span>
            <h3 className="contact__recipient">{CONTACT_INFO.recipientName}</h3>
            <p className="contact__bio">
              {lang === 'es'
                ? 'Escríbenos para consultas sobre disponibilidad, tarjetas de regalo, eventos privados o tarifas de traslado para Spa a Domicilio.'
                : 'Reach out with questions about availability, gift rituals, private gatherings, or travel fees for In-Home Spa sessions.'}
            </p>

            <ul className="contact__list">
              <li>
                <span className="contact__icon">
                  <User size={18} />
                </span>
                <div>
                  <small>{lang === 'es' ? 'Contacto' : 'Recipient'}</small>
                  <strong>{CONTACT_INFO.recipientName}</strong>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <Mail size={18} />
                </span>
                <div>
                  <small>{lang === 'es' ? 'Correo Electrónico' : 'Email'}</small>
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <Phone size={18} />
                </span>
                <div>
                  <small>{lang === 'es' ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}</small>
                  <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
                </div>
              </li>
            </ul>

            <div className="contact__quick-actions">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-bronze"
              >
                <MessageCircle size={17} />
                WhatsApp · {CONTACT_INFO.phoneDisplay}
              </a>
              <a href={CONTACT_INFO.phoneHref} className="btn btn-outline">
                <Phone size={16} />
                {lang === 'es' ? 'Llamar' : 'Call'}
              </a>
            </div>
          </div>

          {/* Contact Email Form */}
          <div className="contact__form-card">
            {result ? (
              <div className="contact__confirm" role="status" aria-live="polite">
                <div className="booking__confirm-icon">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="booking__confirm-title">
                  {lang === 'es' ? '¡Mensaje Enviado!' : 'Message Sent!'}
                </h3>
                <p className="booking__confirm-text">
                  {lang === 'es'
                    ? `Tu consulta ha sido dirigida a ${CONTACT_INFO.recipientName} (${CONTACT_INFO.email}). Responderemos lo antes posible.`
                    : `Your inquiry has been addressed to ${CONTACT_INFO.recipientName} (${CONTACT_INFO.email}). We will respond shortly.`}
                </p>
                <div className="booking__confirm-actions">
                  <a href={result.mailtoUrl} className="btn btn-outline">
                    <Mail size={16} />
                    {lang === 'es' ? 'Abrir en tu app de correo' : 'Open in Email App'}
                  </a>
                  <button type="button" className="btn btn-primary" onClick={resetForm}>
                    {lang === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="contact__form" onSubmit={handleSubmit} noValidate>
                {submitError && (
                  <div className="booking__alert" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <div>
                      <strong>
                        {lang === 'es'
                          ? 'No pudimos enviar tu mensaje en este momento.'
                          : 'We could not send your message right now.'}
                      </strong>
                      <p>
                        {lang === 'es'
                          ? 'Inténtalo de nuevo o envíalo directamente desde tu app de correo:'
                          : 'Please try again or send it directly from your email app:'}
                      </p>
                      <div className="booking__alert-links">
                        <a href={submitError.mailtoUrl}>
                          {lang === 'es' ? 'Abrir en tu app de correo' : 'Open in Email App'}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
                <div className="contact__form-head">
                  <h3>{lang === 'es' ? 'Envía un correo directo' : 'Send a Direct Email'}</h3>
                  <p>
                    {lang === 'es' ? 'Destinatario:' : 'To:'}{' '}
                    <strong>{CONTACT_INFO.email}</strong>
                  </p>
                </div>

                <div className="booking__row">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      {lang === 'es' ? 'Tu Nombre' : 'Your Name'}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      minLength={2}
                      required
                      className="field-control"
                      placeholder={lang === 'es' ? 'Nombre y apellido' : 'Full name'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      data-error="contact-name-error"
                    />
                    <div id="contact-name-error" className="field-error">
                      <span role="img" aria-label="Error">
                        <AlertCircle size={15} />
                      </span>
                      {lang === 'es'
                        ? 'Por favor ingresa tu nombre.'
                        : 'Please enter your name.'}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-phone" className="field-label">
                      {lang === 'es' ? 'Teléfono (opcional)' : 'Phone (optional)'}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="field-control"
                      placeholder="+506 87316137"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    {lang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                  </label>
                  <span id="contact-email-hint" className="field-hint">
                    {lang === 'es' ? 'Formato: tu@correo.com' : 'Format: you@example.com'}
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="field-control"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="contact-email-hint"
                    data-error="contact-email-error"
                  />
                  <div id="contact-email-error" className="field-error">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} />
                    </span>
                    {lang === 'es'
                      ? 'Ingresa un correo electrónico en el formato tu@correo.com.'
                      : 'Enter an email address in the format you@example.com.'}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-subject" className="field-label">
                    {lang === 'es' ? 'Asunto' : 'Subject'}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    className="field-control"
                    placeholder={
                      lang === 'es'
                        ? 'Consulta sobre Spa a Domicilio / Certificado de regalo'
                        : 'Inquiry about In-Home Spa / Gift voucher'
                    }
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    data-error="contact-subject-error"
                  />
                  <div id="contact-subject-error" className="field-error">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} />
                    </span>
                    {lang === 'es'
                      ? 'Por favor incluye un asunto breve (mínimo 3 caracteres).'
                      : 'Please add a brief subject (at least 3 characters).'}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    {lang === 'es' ? 'Mensaje' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    className="field-control"
                    placeholder={
                      lang === 'es'
                        ? 'Cuéntanos cómo podemos ayudarte...'
                        : 'Tell us how we can help...'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    data-error="contact-message-error"
                  />
                  <div id="contact-message-error" className="field-error">
                    <span role="img" aria-label="Error">
                      <AlertCircle size={15} />
                    </span>
                    {lang === 'es'
                      ? 'Escribe un mensaje de al menos 10 caracteres.'
                      : 'Please write a message of at least 10 characters.'}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary contact__submit" disabled={sending}>
                  <Send size={16} />
                  {sending
                    ? lang === 'es'
                      ? 'Enviando...'
                      : 'Sending...'
                    : lang === 'es'
                      ? 'Enviar Mensaje'
                      : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
