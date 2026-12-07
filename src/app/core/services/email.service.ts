import { Injectable } from '@angular/core';
import { ContactPayload, ContactResponse } from '../models/contact.model';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private readonly apiUrl = '/api/send-email';

  async sendContactForm(contactData: ContactPayload): Promise<ContactResponse> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || `Error del servidor (${response.status})`,
        };
      }

      return {
        success: data.success ?? true,
        message: data.message || 'Correo enviado exitosamente',
      };
    } catch (error) {
      console.error('Error enviando formulario de contacto:', error);
      return {
        success: false,
        message: 'No se pudo conectar con el servidor. Intenta de nuevo más tarde.',
      };
    }
  }
}
