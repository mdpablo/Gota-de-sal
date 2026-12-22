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

export type DeliveryStatus = 'sent' | 'needs-activation' | 'failed';

export interface BookingResult {
  referenceId: string;
  status: DeliveryStatus;
  deliveryChannel: 'api-resend' | 'formsubmit' | 'none';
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
  deliveryChannel: 'formsubmit' | 'none';
  errorMessage?: string;
  mailtoUrl: string;
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_INFO.email}`;

function generateRefCode(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GDS-${rand}`;
}

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

async function postFormSubmit(
  body: Record<string, string>,
  timeoutMs = 15000
): Promise<{ status: DeliveryStatus; message?: string }> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    let data: FormSubmitResponse | null = null;
    try {
      data = (await res.json()) as FormSubmitResponse;
    } catch {
      data = null;
    }

    const msg = typeof data?.message === 'string' ? data.message : '';
    const isSuccess = res.ok && (data?.success === true || data?.success === 'true');

    if (isSuccess) {
      return { status: 'sent', message: msg };
    }

    if (msg.toLowerCase().includes('activat')) {
      return { status: 'needs-activation', message: msg };
    }

    return {
      status: 'failed',
      message: msg || `HTTP ${res.status}`,
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      status: 'failed',
      message: isAbort ? 'Request timed out' : 'Network error',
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

  // 1. Try server-side Vercel Function (/api/booking) first when configured with RESEND_API_KEY
  try {
    const apiController = new AbortController();
    const apiTimeout = window.setTimeout(() => apiController.abort(), 12000);
    const apiRes = await fetch('/api/booking', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...payload, referenceId }),
      signal: apiController.signal,
    });
    window.clearTimeout(apiTimeout);

    if (apiRes.ok) {
      const apiData = (await apiRes.json()) as { ok?: boolean; provider?: string };
      if (apiData.ok) {
        return {
          referenceId,
          status: 'sent',
          deliveryChannel: 'api-resend',
          recipientEmail: CONTACT_INFO.email,
          senderCopyEmail: payload.email,
          whatsappUrl,
          mailtoUrl,
        };
      }
    }
  } catch {
    // /api/booking unavailable in plain Vite dev or network error — proceed to FormSubmit
  }

  // 2. Direct browser AJAX submission via FormSubmit with _cc to sender's email
  const fsResult = await postFormSubmit({
    _subject: `Nueva Reserva ${referenceId} — ${payload.serviceName} (${modeLabel})`,
    _replyto: payload.email,
    _cc: payload.email,
    _template: 'table',
    _captcha: 'false',
    email: payload.email,
    name: payload.clientName,
    Referencia: referenceId,
    Modalidad: modeLabel,
    Servicio: payload.serviceName,
    Duracion: payload.durationLabel,
    Tarifa: payload.priceDisplay,
    Fecha: payload.date,
    Hora: payload.time,
    Cliente: payload.clientName,
    Telefono: payload.phone,
    Correo: payload.email,
    Ubicacion_y_Notas: payload.locationNotes || 'N/A',
  });

  return {
    referenceId,
    status: fsResult.status,
    deliveryChannel: fsResult.status === 'failed' ? 'none' : 'formsubmit',
    recipientEmail: CONTACT_INFO.email,
    senderCopyEmail: payload.email,
    errorMessage: fsResult.status === 'sent' ? undefined : fsResult.message,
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

  const fsResult = await postFormSubmit({
    _subject: `[Gota de Sal] ${payload.subject}`,
    _replyto: payload.email,
    _template: 'table',
    _captcha: 'false',
    email: payload.email,
    name: payload.name,
    Destinatario: CONTACT_INFO.recipientName,
    Nombre: payload.name,
    Correo: payload.email,
    Telefono: payload.phone || 'N/A',
    Mensaje: payload.message,
  });

  return {
    status: fsResult.status,
    deliveryChannel: fsResult.status === 'failed' ? 'none' : 'formsubmit',
    errorMessage: fsResult.status === 'sent' ? undefined : fsResult.message,
    mailtoUrl,
  };
}
