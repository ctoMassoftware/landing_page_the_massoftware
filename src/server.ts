import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import twilio from 'twilio';
import sgMail from '@sendgrid/mail';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Middleware for parsing JSON requests
 */
app.use(express.json());

/**
 * Twilio configuration
 */
const accountSid = process.env['TWILIO_SID'] || 'SK9da24afe925b4f71f8ea3f387d1e21a3';
const authToken = process.env['TWILIO_AUTH_TOKEN'] || 'JGcD2Fsev9Bn4v2BaelTCX7k2IMk5Ozq';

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

    const emailContent = `
Nuevo Lead - MásSoftware

Nombre: ${nombre}
Correo: ${email}
Servicio: ${servicio}

Detalles del Proyecto:
${mensaje}
    `;

    sgMail.setApiKey(authToken);

    await sgMail.send({
      to: 'contacto@massoftware.co',
      from: email,
      subject: `Nuevo Lead - ${servicio}`,
      text: emailContent,
      html: `<pre>${emailContent}</pre>`,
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
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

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
 * Start the server if this module is the main entry point, or it is ran via PM2.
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
