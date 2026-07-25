# Migración a Twilio para Envío de Correos - Plan de Implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar funcionalidad de envío de correos usando Twilio SendGrid en lugar de Kapso, integrando un servicio frontend que comunique con un endpoint backend en el servidor Express.

**Architecture:** 
- Frontend: Angular service que POST datos del formulario a un endpoint backend
- Backend: Express endpoint `/api/send-email` que recibe datos y usa Twilio/SendGrid para enviar correos
- Las credenciales de Twilio se configuran como variables de entorno en el servidor

**Tech Stack:** 
- Angular 20.3 (frontend), Express 5.1 (backend), Twilio Node.js SDK para SendGrid

## Global Constraints

- No usar Kapso (remover completamente cualquier referencia)
- Credenciales de Twilio: SID = SK9da24afe925b4f71f8ea3f387d1e21a3, Secret = JGcD2Fsev9Bn4v2BaelTCX7k2IMk5Ozq
- Mantener el formulario bilingüe (español/inglés)
- El flujo de WhatsApp se mantiene como alternativa
- No romper tests existentes

---

## Task 1: Instalar dependencias de Twilio

**Files:**
- Modify: `package.json`

**Interfaces:**
- Produces: `twilio` npm package disponible para importar en server.ts

- [ ] **Step 1: Instalar el SDK de Twilio/SendGrid**

```bash
cd /mnt/c/Users/CyberScuba/Documents/Trabajo/massoftware.co/landing_page_the_massoftware
npm install twilio @sendgrid/mail
```

- [ ] **Step 2: Verificar que se agregó a package.json**

```bash
grep -E "twilio|@sendgrid" package.json
```

Expected output: líneas con `"twilio": "^<version>"` y `"@sendgrid/mail": "^<version>"`

---

## Task 2: Crear servicio de email en el frontend

**Files:**
- Create: `src/app/services/email.service.ts`

**Interfaces:**
- Consumes: nada
- Produces: clase `EmailService` con método `sendContactForm(contactData: {nombre: string; email: string; servicio: string; mensaje: string}): Promise<{success: boolean; message: string}>`

- [ ] **Step 1: Crear el archivo del servicio**

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private apiUrl = '/api/send-email';

  constructor() {}

  sendContactForm(contactData: {
    nombre: string;
    email: string;
    servicio: string;
    mensaje: string;
  }): Promise<{ success: boolean; message: string }> {
    return fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .catch((error) => {
        console.error('Error sending contact form:', error);
        return { success: false, message: 'Error al enviar el formulario' };
      });
  }
}
```

---

## Task 3: Crear endpoint de email en el servidor Express

**Files:**
- Modify: `src/server.ts`

**Interfaces:**
- Consumes: variables de entorno `TWILIO_SID` y `TWILIO_AUTH_TOKEN`
- Produces: endpoint POST `/api/send-email` que recibe `{nombre, email, servicio, mensaje}` y retorna `{success: boolean; message: string}`

**Implementation Notes:**
- El endpoint debe validar que todos los campos estén presentes
- Usar @sendgrid/mail para enviar correos
- Agregar `app.use(express.json())` middleware antes del endpoint

---

## Task 4: Modificar componente Contact para usar email

**Files:**
- Modify: `src/app/components/contact/contact.ts`
- Modify: `src/app/components/contact/contact.html`

**Interfaces:**
- Consumes: `EmailService` (de Task 2)
- Produces: método `enviarFormulario()` que valida, llama al servicio de email, y maneja respuestas

**Implementation Notes:**
- Agregar import de EmailService
- Inyectar en constructor
- Crear método `enviarFormulario()` que llama `this.emailService.sendContactForm()`
- En el template HTML, agregar botón que llama a `enviarFormulario()`
- Agregar textos bilingües para el botón y mensajes de éxito/error

---

## Task 5: Configurar variables de entorno

**Files:**
- Create: `.env.example`
- Create: `.env`
- Modify: `.gitignore`

**Interfaces:**
- Produces: variables de entorno TWILIO_SID y TWILIO_AUTH_TOKEN disponibles en server.ts

**Implementation Notes:**
- `.env` contiene las credenciales reales (NO debe ser commiteado)
- `.env.example` es la plantilla sin valores
- Agregar `.env` a .gitignore

---

## Task 6: Verificar y remover referencias a Kapso

**Files:**
- Search entire codebase

**Interfaces:**
- Consumes: nada
- Produces: confirmación de que Kapso está completamente removido

**Implementation Notes:**
- Buscar recursivamente en src/ por "kapso", "Kapso", "KAPSO"
- Buscar en package.json por cualquier dependencia de Kapso
- Reportar hallazgos

---

## Task 7: Prueba básica del endpoint

**Files:**
- Test: Manual curl test del endpoint

**Interfaces:**
- Consumes: servidor running en localhost:4000
- Produces: respuesta de éxito o error del endpoint

**Implementation Notes:**
- Iniciar servidor con `npm run serve:ssr:massoftware`
- Probar endpoint con curl
- Reportar resultados
