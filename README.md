# Massoftware Landing Page

**AI-First Software Development Landing Page** - Built with Angular 20.3, Server-Side Rendering (SSR), and Twilio Email Integration

![Status](https://img.shields.io/badge/status-production-brightgreen)
![Angular](https://img.shields.io/badge/Angular-20.3-red)
![SSR](https://img.shields.io/badge/SSR-Netlify-blue)
![Twilio](https://img.shields.io/badge/Twilio-SendGrid-orange)

## 🚀 Quick Start

### Development Server

```bash
npm start
```

The development server runs on `http://localhost:4200/` with hot reload.

### Production Server (SSR)

```bash
npm run build
npm run serve:ssr:massoftware
```

Server runs on `http://localhost:4000` with full SSR rendering.

## ✨ Features

- **Multi-language Support** (Spanish/English) - LanguageService for i18n
- **Server-Side Rendering** - Angular SSR via Netlify Angular Runtime
- **Contact Form** - Email via Twilio SendGrid + WhatsApp integration
- **Responsive Design** - Custom CSS, mobile-first approach
- **Portfolio Section** - Client showcase
- **Service Cards** - Three core offerings (Web Ecosystems, Mobile Apps, Custom Software)
- **Process Timeline** - 4-step development methodology

## 🔧 Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Angular | 20.3.0 | Frontend framework |
| Express | 5.1.0 | Backend server |
| Twilio | 5.13.1 | Email integration |
| SendGrid | 8.1.6 | Email delivery |
| Netlify Runtime | 4.0.0 | SSR hosting |

## 📧 Email Integration

Implemented Twilio SendGrid for contact form submissions:

```typescript
// Frontend: EmailService
POST /api/send-email
{
  "nombre": "John Doe",
  "email": "john@example.com",
  "servicio": "Web Ecosystem & AI",
  "mensaje": "Project details..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Correo enviado exitosamente"
}
```

## 📱 Contact Methods

1. **Email** - Twilio SendGrid integration → contacto@massoftware.co
2. **WhatsApp** - Direct link to 3108030240 with preformatted message

## 🔐 Environment Variables

Create `.env` file (in `.gitignore`):

```bash
TWILIO_SID=SK9da24afe925b4f71f8ea3f387d1e21a3
TWILIO_AUTH_TOKEN=JGcD2Fsev9Bn4v2BaelTCX7k2IMk5Ozq
```

## 📁 Project Structure

```
src/app/
├── components/        # Page sections (hero, services, contact, etc.)
├── layout/           # Header and footer
├── services/         # LanguageService, EmailService
├── app.ts            # Root component
├── app.routes.ts     # Client routing
├── app.config.ts     # CSR configuration
├── app.config.server.ts  # SSR configuration
└── server.ts         # Express server
```

## 📚 Available Commands

```bash
# Development
npm start                    # Run dev server (http://localhost:4200)
npm run watch              # Build watch mode

# Production
npm run build              # Build SSR bundle
npm run serve:ssr:massoftware  # Run SSR server (http://localhost:4000)

# Testing
npm test                   # Run unit tests
ng test --watch           # Watch mode tests
```

## 🧪 Testing

```bash
npm test
```

Runs Karma + Jasmine test suite with Chrome launcher.

## 🚀 Deployment

Configured for **Netlify** deployment:

```bash
npm run build
```

Netlify automatically:
- Builds SSR bundle
- Publishes from `dist/massoftware/browser/`
- Routes to serverless function via `netlify.toml`

Visit: https://massoftware.co (when deployed)

## 🔄 Build Output

- **Browser bundle:** `dist/massoftware/browser/`
- **Server bundle:** `dist/massoftware/server/`
- **Max budget:** 500kB initial, 1MB total (enforced)

## 🤝 Contributing

1. Create feature branch
2. Update translations in `LanguageService` if adding text
3. Test components (`npm test`)
4. Commit with clear message
5. Create pull request

## 📞 Support

For questions about the landing page:
- Email: carlos.martinez@celuweb.com
- WhatsApp: https://wa.me/573108030240

---

**Last Updated:** 2026-07-25  
**Build:** Production with Twilio SSR Integration  
**Status:** Ready for deployment
