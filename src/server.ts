import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import { getContext } from '@netlify/angular-runtime/app-engine.js';
import sgMail from '@sendgrid/mail';

const angularAppEngine = new AngularAppEngine();

/**
 * Escapes HTML characters in user input to prevent injection in the email body.
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function jsonResponse(status: number, message: string): Response {
  return Response.json({ success: status < 400, message }, { status });
}

/**
 * Handles contact form submissions: POST /api/send-email
 * Requires SENDGRID_API_KEY (and optionally CONTACT_EMAIL) in the environment.
 */
async function handleSendEmail(request: Request): Promise<Response> {
  try {
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse(400, 'Cuerpo de la solicitud inválido');
    }

    const { nombre, email, servicio, mensaje } = body ?? {};

    if (!nombre || !email || !servicio || !mensaje) {
      return jsonResponse(400, 'Faltan campos requeridos');
    }

    const trimmedNombre = String(nombre).trim();
    const trimmedEmail = String(email).trim();
    const trimmedServicio = String(servicio).trim();
    const trimmedMensaje = String(mensaje).trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail) || trimmedEmail.length > 254) {
      return jsonResponse(422, 'Formato de correo electrónico inválido');
    }

    if (trimmedNombre.length < 2 || trimmedNombre.length > 100) {
      return jsonResponse(422, 'El nombre debe tener entre 2 y 100 caracteres');
    }

    if (trimmedMensaje.length < 10 || trimmedMensaje.length > 3000) {
      return jsonResponse(422, 'El mensaje debe tener entre 10 y 3000 caracteres');
    }

    const sendgridApiKey = process.env['SENDGRID_API_KEY'];
    if (!sendgridApiKey) {
      console.warn('SENDGRID_API_KEY no está configurada en las variables de entorno.');
      return jsonResponse(
        503,
        'Servicio de correo temporalmente no disponible (configuración de envío pendiente)',
      );
    }
    sgMail.setApiKey(sendgridApiKey);

    const contactEmail = process.env['CONTACT_EMAIL'] || 'contacto@massoftware.co';

    const emailContent = `
Nuevo Lead - MásSoftware

Nombre: ${trimmedNombre}
Correo: ${trimmedEmail}
Servicio: ${trimmedServicio}

Detalles del Proyecto:
${trimmedMensaje}
    `;

    await sgMail.send({
      to: contactEmail,
      from: contactEmail,
      replyTo: trimmedEmail,
      subject: `Nuevo Lead - ${trimmedServicio}`,
      text: emailContent,
      html: `
        <h2>Nuevo Lead - MásSoftware</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(trimmedNombre)}</p>
        <p><strong>Correo:</strong> ${escapeHtml(trimmedEmail)}</p>
        <p><strong>Servicio:</strong> ${escapeHtml(trimmedServicio)}</p>
        <p><strong>Detalles del Proyecto:</strong></p>
        <p style="white-space: pre-wrap; font-family: sans-serif;">${escapeHtml(trimmedMensaje)}</p>
      `,
    });

    return jsonResponse(200, 'Correo enviado exitosamente');
  } catch (error) {
    console.error('Error sending email:', error);
    return jsonResponse(500, 'Error al enviar el correo');
  }
}

export async function netlifyAppEngineHandler(request: Request): Promise<Response> {
  const context = getContext();
  const pathname = new URL(request.url).pathname;

  if (pathname === '/api/send-email') {
    if (request.method !== 'POST') {
      return jsonResponse(405, 'Método no permitido');
    }
    return handleSendEmail(request);
  }

  const result = await angularAppEngine.handle(request, context);
  return result || new Response('Not found', { status: 404 });
}

/**
 * The request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createRequestHandler(netlifyAppEngineHandler);
