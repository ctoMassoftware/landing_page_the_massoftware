import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '../../../../core/services/language.service';
import { EmailService } from '../../../../core/services/email.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly langService = inject(LanguageService);
  private readonly emailService = inject(EmailService);
  private readonly cdr = inject(ChangeDetectorRef);

  enviando = false;
  mensajeFeedback: string | null = null;
  esFeedbackExito = false;

  contactoForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    servicio: new FormControl('Ecosistema Web & AI', [Validators.required]),
    mensaje: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  seleccionarServicio(servicio: string): void {
    this.contactoForm.get('servicio')?.setValue(servicio);
    this.contactoForm.get('servicio')?.markAsDirty();
    this.contactoForm.get('servicio')?.markAsTouched();
    this.cdr.markForCheck();
  }

  capitalizarNombre(): void {
    const control = this.contactoForm.get('nombre');
    if (control?.value) {
      const transformado = control.value
        .split(' ')
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
        .join(' ');
      control.setValue(transformado);
    }
  }

  aMinusculas(): void {
    const control = this.contactoForm.get('email');
    if (control?.value) {
      control.setValue(control.value.toLowerCase());
    }
  }

  capitalizarMensaje(): void {
    const control = this.contactoForm.get('mensaje');
    if (control?.value) {
      const transformado = control.value.charAt(0).toUpperCase() + control.value.slice(1);
      control.setValue(transformado);
    }
  }

  enviarWhatsApp(): void {
    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      alert(this.langService.t.contact.alerta);
      return;
    }

    const { nombre, email, servicio, mensaje } = this.contactoForm.value;
    const texto = `*Nuevo Lead - MásSoftware*\n\n*Nombre:* ${nombre}\n*Correo:* ${email}\n*Servicio:* ${servicio}\n\n*Detalles del Proyecto:*\n${mensaje}`;
    const numeroDestino = '573108030240';
    const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');

    this.contactoForm.reset({ servicio: 'Ecosistema Web & AI' });
  }

  async enviarFormulario(): Promise<void> {
    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      alert(this.langService.t.contact.alerta);
      return;
    }

    const { nombre, email, servicio, mensaje } = this.contactoForm.value;
    this.enviando = true;
    this.mensajeFeedback = null;
    this.cdr.markForCheck();

    try {
      const result = await this.emailService.sendContactForm({
        nombre: nombre || '',
        email: email || '',
        servicio: servicio || '',
        mensaje: mensaje || '',
      });

      this.esFeedbackExito = result.success;
      if (result.success) {
        this.mensajeFeedback =
          this.langService.idiomaActual === 'es'
            ? '¡Correo enviado exitosamente! Nos contactaremos contigo muy pronto.'
            : 'Email sent successfully! We will get in touch with you shortly.';
        this.contactoForm.reset({ servicio: 'Ecosistema Web & AI' });
      } else {
        this.mensajeFeedback = result.message;
      }
    } catch {
      this.esFeedbackExito = false;
      this.mensajeFeedback =
        this.langService.idiomaActual === 'es'
          ? 'Error al enviar el correo. Por favor intenta por WhatsApp.'
          : 'Error sending email. Please reach out via WhatsApp.';
    } finally {
      this.enviando = false;
      this.cdr.markForCheck();
    }
  }
}
