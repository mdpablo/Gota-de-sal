import { metric } from '@vercel/functions';

declare const process: {
  env: Record<string, string | undefined>;
};

const RECIPIENT_EMAIL = 'fer_tg@hotmail.es';
const RECIPIENT_NAME = 'Maria Fernanda Torres Guevara';

interface ContactRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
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

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();

  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const phone = (body.phone || '').trim();
    const subject = (body.subject || '').trim();
    const message = (body.message || '').trim();

    if (!name || !EMAIL_RE.test(email) || !subject || message.length < 10) {
      metric('contact.submitted', 1, { outcome: 'validation_error', provider: 'resend' });
      return Response.json(
        { ok: false, error: 'Missing or invalid contact fields.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured in Vercel environment variables.');
      metric('contact.submitted', 1, { outcome: 'misconfigured', provider: 'resend' });
      return Response.json(
        { ok: false, error: 'Email service is not configured (missing RESEND_API_KEY).' },
        { status: 503 }
      );
    }

    const fromAddress =
      process.env.BOOKING_FROM_EMAIL || 'Gota de Sal Spa <onboarding@resend.dev>';

    const html = `
      <div style="background:#FAF8F4;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#3D2B1F;">
        <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #EAE0D0;border-radius:16px;overflow:hidden;">
          <div style="background:#3D2B1F;padding:24px 28px;text-align:center;">
            <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#DFBE91;">ESENCIA • PRESENCIA • CONEXIÓN</p>
            <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-weight:400;font-size:28px;color:#FAF8F4;">Gota de Sal</h1>
            <p style="margin:4px 0 0;font-size:13px;color:#EAE0D0;">Nuevo Mensaje de Contacto</p>
          </div>
          <div style="padding:28px;">
            <p style="margin:0 0 16px;font-size:14px;color:#5C4637;">Para: <strong>${escapeHtml(RECIPIENT_NAME)}</strong></p>
            <table style="width:100%;border-collapse:collapse;border:1px solid #EAE0D0;">
              <tbody>
                <tr>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;font-weight:600;color:#8C6A43;width:32%;font-size:13px;">Nombre</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;color:#3D2B1F;font-size:14px;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;font-weight:600;color:#8C6A43;font-size:13px;">Correo</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;color:#3D2B1F;font-size:14px;">${escapeHtml(email)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;font-weight:600;color:#8C6A43;font-size:13px;">Teléfono</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;color:#3D2B1F;font-size:14px;">${escapeHtml(phone || 'N/A')}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;font-weight:600;color:#8C6A43;font-size:13px;">Asunto</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #EAE0D0;color:#3D2B1F;font-size:14px;">${escapeHtml(subject)}</td>
                </tr>
              </tbody>
            </table>
            <div style="margin-top:18px;padding:16px;background:#FAF8F4;border-radius:10px;border:1px solid #EAE0D0;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#3D2B1F;">${escapeHtml(message)}</div>
          </div>
        </div>
      </div>
    `;

    const text = [
      `Mensaje desde Gota de Sal — Experiencia Spa`,
      `Para: ${RECIPIENT_NAME} (${RECIPIENT_EMAIL})`,
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone || 'N/A'}`,
      `Asunto: ${subject}`,
      '',
      message,
    ].join('\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `[Gota de Sal] ${subject}`,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error('Resend contact delivery error:', res.status, errBody.slice(0, 240));
      metric('contact.submitted', 1, { outcome: 'error', provider: 'resend' });
      return Response.json(
        { ok: false, error: `Resend HTTP ${res.status}` },
        { status: 502 }
      );
    }

    metric('contact.submitted', 1, { outcome: 'success', provider: 'resend' });
    return Response.json({ ok: true, provider: 'resend' });
  } catch (error) {
    console.error('Contact handler error:', error);
    metric('contact.submitted', 1, { outcome: 'error', provider: 'resend' });
    return Response.json(
      { ok: false, error: 'Unexpected error sending message.' },
      { status: 500 }
    );
  } finally {
    metric('contact.duration_ms', performance.now() - startedAt);
  }
}
