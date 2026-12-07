import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import sgMail from '@sendgrid/mail';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Middleware for parsing JSON requests
 */
app.use(express.json());

/**
 * Helper to escape HTML characters in user input to prevent injection
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * SendGrid configuration from environment variables
 */
const sendgridApiKey = process.env['SENDGRID_API_KEY'];
if (sendgridApiKey) {
  sgMail.setApiKey(sendgridApiKey);
}

const contactEmail = process.env['CONTACT_EMAIL'] || 'contacto@massoftware.co';

/**
 * Email endpoint for sending contact form submissions
 */
app.post('/api/send-email', async (req, res) => {
  try {
    const { nombre, email, servicio, mensaje } = req.body;

    if (!nombre || !email || !servicio || !mensaje) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos',
      });
    }

    const trimmedNombre = String(nombre).trim();
    const trimmedEmail = String(email).trim();
    const trimmedServicio = String(servicio).trim();
    const trimmedMensaje = String(mensaje).trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail) || trimmedEmail.length > 254) {
      return res.status(422).json({
        success: false,
        message: 'Formato de correo electrónico inválido',
      });
    }

    if (trimmedNombre.length < 2 || trimmedNombre.length > 100) {
      return res.status(422).json({
        success: false,
        message: 'El nombre debe tener entre 2 y 100 caracteres',
      });
    }

    if (trimmedMensaje.length < 10 || trimmedMensaje.length > 3000) {
      return res.status(422).json({
        success: false,
        message: 'El mensaje debe tener entre 10 y 3000 caracteres',
      });
    }

    if (!sendgridApiKey) {
      console.warn('SENDGRID_API_KEY no está configurada en las variables de entorno.');
      return res.status(503).json({
        success: false,
        message: 'Servicio de correo temporalmente no disponible (configuración de envío pendiente)',
      });
    }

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

    return res.json({
      success: true,
      message: 'Correo enviado exitosamente',
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({
      success: false,
      message: 'Error al enviar el correo',
    });
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is run via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
