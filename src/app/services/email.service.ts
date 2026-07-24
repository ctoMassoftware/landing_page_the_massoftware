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
