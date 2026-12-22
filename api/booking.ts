import { metric } from '@vercel/functions';

declare const process: {
  env: Record<string, string | undefined>;
};

const RECIPIENT_EMAIL = 'fer_tg@hotmail.es';
const RECIPIENT_NAME = 'Maria Fernanda Torres Guevara';
const PHONE_DISPLAY = '+506 87316137';

interface BookingRequestBody {
  referenceId?: string;
  category?: 'in-home' | 'studio';
  serviceId?: string;
  serviceName?: string;
  durationLabel?: string;
  priceDisplay?: string;
  date?: string;
  time?: string;
  clientName?: string;
  phone?: string;
  email?: string;
  locationNotes?: string;
  lang?: 'es' | 'en';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildBookingEmailHtml(params: {
  heading: string;
  intro: string;
  referenceId: string;
  modeLabel: string;
  serviceName: string;
  durationLabel: string;
  priceDisplay: string;
  date: string;
  time: string;
  clientName: string;
  phone: string;
  email: string;
  locationNotes: string;
  footerNote: string;
}): string {
  const rows: Array<[string, string]> = [
    ['Referencia / Reference', params.referenceId],
    ['Modalidad / Mode', params.modeLabel],
    ['Ritual / Service', params.serviceName],
    ['Duración / Duration', params.durationLabel],
    ['Tarifa / Rate', params.priceDisplay],
    ['Fecha / Date', params.date],
    ['Hora / Time', params.time],
    ['Cliente / Client', params.clientName],
    ['Teléfono / Phone', params.phone],
    ['Correo / Email', params.email],
    ['Ubicación y Notas / Notes', params.locationNotes || 'N/A'],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;font-weight:600;color:#8C6A43;width:40%;font-size:13px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;color:#3D2B1F;font-size:14px;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="background:#FAF8F4;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#3D2B1F;">
      <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #EAE0D0;border-radius:16px;overflow:hidden;">
        <div style="background:#3D2B1F;padding:24px 28px;text-align:center;">
          <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#DFBE91;">ESENCIA • PRESENCIA • CONEXIÓN</p>
          <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-weight:400;font-size:28px;color:#FAF8F4;">Gota de Sal</h1>
          <p style="margin:4px 0 0;font-size:13px;color:#EAE0D0;">Experiencia Spa</p>
        </div>
        <div style="padding:28px;">
          <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-weight:500;font-size:22px;color:#3D2B1F;">${escapeHtml(params.heading)}</h2>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#5C4637;">${escapeHtml(params.intro)}</p>
          <table style="width:100%;border-collapse:collapse;border:1px solid #EAE0D0;border-radius:10px;overflow:hidden;">
            <tbody>${rowsHtml}</tbody>
          </table>
          <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#786353;">${escapeHtml(params.footerNote)}</p>
        </div>
      </div>
    </div>
  `;
}

async function sendViaResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to: string;
    subject: string;
    html: string;
    text: string;
  }
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    return { ok: false, error: `Resend HTTP ${res.status}: ${body.slice(0, 240)}` };
  }

  const data = (await res.json().catch(() => ({}))) as { id?: string };
  return { ok: true, id: data.id };
}

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();

  try {
    const body = (await request.json()) as BookingRequestBody;

    const referenceId =
      (body.referenceId || '').trim() ||
      `GDS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const category = body.category === 'studio' ? 'studio' : 'in-home';
    const modeLabel = category === 'in-home' ? 'In-Home Spa' : 'Studio';
    const serviceName = (body.serviceName || '').trim();
    const durationLabel = (body.durationLabel || '').trim();
    const priceDisplay = (body.priceDisplay || '').trim();
    const date = (body.date || '').trim();
    const time = (body.time || '').trim();
    const clientName = (body.clientName || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const locationNotes = (body.locationNotes || '').trim();
    const isSpanish = body.lang !== 'en';

    if (!serviceName || !date || !time || !clientName || !phone || !EMAIL_RE.test(email)) {
      metric('booking.submitted', 1, { outcome: 'validation_error', provider: 'resend' });
      return Response.json(
        { ok: false, error: 'Missing or invalid booking fields.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured in Vercel environment variables.');
      metric('booking.submitted', 1, { outcome: 'misconfigured', provider: 'resend' });
      return Response.json(
        { ok: false, error: 'Email service is not configured (missing RESEND_API_KEY).' },
        { status: 503 }
      );
    }

    const fromAddress =
      process.env.BOOKING_FROM_EMAIL || 'Gota de Sal Spa <onboarding@resend.dev>';

    const summaryLines = [
      `Referencia: ${referenceId}`,
      `Modalidad: ${modeLabel}`,
      `Ritual: ${serviceName} (${durationLabel} - ${priceDisplay})`,
      `Fecha y Hora: ${date} · ${time}`,
      `Cliente: ${clientName}`,
      `Teléfono: ${phone}`,
      `Correo: ${email}`,
      `Ubicación / Notas: ${locationNotes || 'N/A'}`,
    ].join('\n');

    const ownerHtml = buildBookingEmailHtml({
      heading: `Nueva Solicitud de Reserva · ${referenceId}`,
      intro: `${clientName} ha solicitado una cita a través del sitio web de Gota de Sal.`,
      referenceId,
      modeLabel,
      serviceName,
      durationLabel,
      priceDisplay,
      date,
      time,
      clientName,
      phone,
      email,
      locationNotes,
      footerNote: `Puedes responder directamente a este correo para escribirle a ${clientName} (${email}).`,
    });

    const clientHtml = buildBookingEmailHtml({
      heading: isSpanish
        ? `Copia de tu Reserva · ${referenceId}`
        : `Copy of Your Reservation · ${referenceId}`,
      intro: isSpanish
        ? `Hola ${clientName}, hemos enviado tu solicitud de reserva a ${RECIPIENT_NAME}. Aquí tienes una copia con los detalles:`
        : `Hi ${clientName}, we have sent your reservation request to ${RECIPIENT_NAME}. Here is a copy of your details:`,
      referenceId,
      modeLabel,
      serviceName,
      durationLabel,
      priceDisplay,
      date,
      time,
      clientName,
      phone,
      email,
      locationNotes,
      footerNote: isSpanish
        ? `Si deseas coordinar o modificar tu cita, contáctanos al ${PHONE_DISPLAY} o responde a ${RECIPIENT_EMAIL}.`
        : `To adjust or confirm your session, contact us at ${PHONE_DISPLAY} or reply to ${RECIPIENT_EMAIL}.`,
    });

    const [ownerRes, clientRes] = await Promise.all([
      sendViaResend(resendApiKey, {
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `Nueva Reserva ${referenceId} — ${serviceName} (${modeLabel})`,
        html: ownerHtml,
        text: `Nueva Reserva Gota de Sal\n\n${summaryLines}`,
      }),
      sendViaResend(resendApiKey, {
        from: fromAddress,
        to: [email],
        reply_to: RECIPIENT_EMAIL,
        subject: isSpanish
          ? `Copia de tu Reserva ${referenceId} — Gota de Sal Experiencia Spa`
          : `Your Booking Copy ${referenceId} — Gota de Sal Experiencia Spa`,
        html: clientHtml,
        text: `${isSpanish ? 'Copia de tu reserva en Gota de Sal' : 'Copy of your Gota de Sal booking'}\n\n${summaryLines}\n\n${RECIPIENT_NAME} · ${PHONE_DISPLAY} · ${RECIPIENT_EMAIL}`,
      }),
    ]);

    if (!ownerRes.ok || !clientRes.ok) {
      console.error('Resend booking delivery error:', { ownerRes, clientRes, referenceId });
      metric('booking.submitted', 1, { outcome: 'error', provider: 'resend' });
      return Response.json(
        {
          ok: false,
          referenceId,
          error: ownerRes.error || clientRes.error || 'Email delivery failed.',
        },
        { status: 502 }
      );
    }

    metric('booking.submitted', 1, { outcome: 'success', provider: 'resend' });
    return Response.json({
      ok: true,
      provider: 'resend',
      referenceId,
      sentTo: [RECIPIENT_EMAIL, email],
    });
  } catch (error) {
    console.error('Booking handler error:', error);
    metric('booking.submitted', 1, { outcome: 'error', provider: 'resend' });
    return Response.json(
      { ok: false, error: 'Unexpected error processing booking.' },
      { status: 500 }
    );
  } finally {
    metric('booking.duration_ms', performance.now() - startedAt);
  }
}
