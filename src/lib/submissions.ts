import { CONTACT_INFO, type ServiceCategory } from '../data/spaData';

export interface BookingPayload {
  category: ServiceCategory;
  serviceId: string;
  serviceName: string;
  durationLabel: string;
  priceDisplay: string;
  date: string;
  time: string;
  clientName: string;
  phone: string;
  email: string;
  locationNotes: string;
}

export interface BookingResult {
  referenceId: string;
  deliveryChannel: 'email-endpoint' | 'local-confirmed';
  whatsappUrl: string;
  mailtoUrl: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactResult {
  deliveryChannel: 'email-endpoint' | 'mailto-ready';
  mailtoUrl: string;
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_INFO.email}`;

function generateRefCode(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GDS-${rand}`;
}

export async function submitBooking(payload: BookingPayload): Promise<BookingResult> {
  const referenceId = generateRefCode();
  const modeLabel = payload.category === 'in-home' ? 'In-Home Spa' : 'Studio';

  const summaryText = [
    `Nueva Reserva Gota de Sal (${referenceId})`,
    `Modalidad: ${modeLabel}`,
    `Ritual: ${payload.serviceName} (${payload.durationLabel} - ${payload.priceDisplay})`,
    `Fecha y Hora: ${payload.date} · ${payload.time}`,
    `Cliente: ${payload.clientName}`,
    `Teléfono: ${payload.phone}`,
    `Correo: ${payload.email}`,
    payload.locationNotes ? `Ubicación / Notas: ${payload.locationNotes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(summaryText)}`;
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Reserva ${referenceId} — ${payload.serviceName}`
  )}&body=${encodeURIComponent(summaryText)}`;

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5500);
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Nueva Reserva ${referenceId} — ${payload.serviceName} (${modeLabel})`,
        _template: 'table',
        Referencia: referenceId,
        Modalidad: modeLabel,
        Servicio: payload.serviceName,
        Duracion: payload.durationLabel,
        Tarifa: payload.priceDisplay,
        Fecha: payload.date,
        Hora: payload.time,
        Cliente: payload.clientName,
        Telefono: payload.phone,
        Email: payload.email,
        Ubicacion_y_Notas: payload.locationNotes || 'N/A',
      }),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (res.ok) {
      return { referenceId, deliveryChannel: 'email-endpoint', whatsappUrl, mailtoUrl };
    }
  } catch {
    // Graceful fallback when offline or blocked in sandboxed preview
  }

  return { referenceId, deliveryChannel: 'local-confirmed', whatsappUrl, mailtoUrl };
}

export async function submitContactMessage(payload: ContactPayload): Promise<ContactResult> {
  const body = [
    `Mensaje desde Gota de Sal — Experiencia Spa`,
    `Para: ${CONTACT_INFO.recipientName} (${CONTACT_INFO.email})`,
    `Nombre: ${payload.name}`,
    `Correo: ${payload.email}`,
    payload.phone ? `Teléfono: ${payload.phone}` : '',
    `Asunto: ${payload.subject}`,
    '',
    payload.message,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `[Gota de Sal] ${payload.subject}`
  )}&body=${encodeURIComponent(body)}`;

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5500);
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[Gota de Sal] ${payload.subject}`,
        _replyto: payload.email,
        _template: 'table',
        Destinatario: CONTACT_INFO.recipientName,
        Nombre: payload.name,
        Email: payload.email,
        Telefono: payload.phone || 'N/A',
        Mensaje: payload.message,
      }),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (res.ok) {
      return { deliveryChannel: 'email-endpoint', mailtoUrl };
    }
  } catch {
    // Graceful fallback
  }

  return { deliveryChannel: 'mailto-ready', mailtoUrl };
}
