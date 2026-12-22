import { CONTACT_INFO, type Language, type ServiceCategory } from '../data/spaData';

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
  lang: Language;
}

export type DeliveryStatus = 'sent' | 'failed';

export interface BookingResult {
  referenceId: string;
  status: DeliveryStatus;
  recipientEmail: string;
  senderCopyEmail: string;
  errorMessage?: string;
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
  status: DeliveryStatus;
  errorMessage?: string;
  mailtoUrl: string;
}

function generateRefCode(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GDS-${rand}`;
}

async function postJson(
  url: string,
  payload: unknown,
  timeoutMs = 15000
): Promise<{ ok: boolean; error?: string }> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

    if (res.ok && data?.ok) {
      return { ok: true };
    }

    return {
      ok: false,
      error: data?.error || `HTTP ${res.status}`,
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      error: isAbort ? 'Request timed out' : 'Network error',
    };
  } finally {
    window.clearTimeout(timeout);
  }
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
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?cc=${encodeURIComponent(
    payload.email
  )}&subject=${encodeURIComponent(
    `Reserva ${referenceId} — ${payload.serviceName}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const res = await postJson('/api/booking', { ...payload, referenceId });

  return {
    referenceId,
    status: res.ok ? 'sent' : 'failed',
    recipientEmail: CONTACT_INFO.email,
    senderCopyEmail: payload.email,
    errorMessage: res.ok ? undefined : res.error,
    whatsappUrl,
    mailtoUrl,
  };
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

  const res = await postJson('/api/contact', payload);

  return {
    status: res.ok ? 'sent' : 'failed',
    errorMessage: res.ok ? undefined : res.error,
    mailtoUrl,
  };
}
