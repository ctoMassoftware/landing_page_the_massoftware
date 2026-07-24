import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { LanguageService } from '../../services/language.service';
import { EmailService } from '../../services/email.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule], // IMPORTANTE: Agregamos el módulo reactivo aquí
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  
  constructor(
    public langService: LanguageService,
    private emailService: EmailService
  ) {}

  // --- VARIABLES PARA LA INTERFAZ DE LA IA ---
  cargandoIA: boolean = false;
  respuestaIA: any = null;

  // --- FORMULARIO REACTIVO ---
  contactoForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    servicio: new FormControl('No especificado', [Validators.required]),
    mensaje: new FormControl('', [Validators.required, Validators.minLength(10)])
  });

  textos: any = {
    es: {
      badge: ' Hablemos de tu proyecto',
      titulo1: '¿Listo para dar el',
      tituloResalte: 'siguiente paso?',
      sub1: 'Cuéntanos sobre tu idea y te enviaremos una propuesta técnica y económica en menos de ',
      sub2: '24 horas',
      metodo: 'Email Directo',
      lblNombre: 'Nombre Completo',
      plcNombre: 'Ej. Juan Pérez',
      lblEmail: 'Correo Electrónico',
      plcEmail: 'juan@empresa.com',
      lblServicio: 'Servicio de Interés',
      optDefault: 'Selecciona una opción...',
      opt1: 'Ecosistema Web & AI',
      opt2: 'App Móvil (iOS/Android)',
      opt3: 'Software a Medida',
      lblMensaje: 'Cuéntanos tu idea',
      plcMensaje: 'Describe brevemente tu proyecto, objetivos y funcionalidades...',
      btnCotizar: 'Solicitar Cotización ',
      btnEnviarEmail: 'Enviar por Correo',
      alerta: ' Por favor, revisa que todos los campos estén llenos correctamente.'
    },
    en: {
      badge: " Let's talk about your project",
      titulo1: 'Ready to take the',
      tituloResalte: 'next step?',
      sub1: 'Tell us about your idea and we will send you a technical and economic proposal in less than ',
      sub2: '24 hours',
      metodo: 'Direct Email',
      lblNombre: 'Full Name',
      plcNombre: 'e.g. John Doe',
      lblEmail: 'Email Address',
      plcEmail: 'john@company.com',
      lblServicio: 'Service of Interest',
      optDefault: 'Select an option...',
      opt1: 'Web Ecosystem & AI',
      opt2: 'Mobile App (iOS/Android)',
      opt3: 'Custom Software',
      lblMensaje: 'Tell us your idea',
      plcMensaje: 'Briefly describe your project, objectives, and features...',
      btnCotizar: 'Request a Quote ',
      btnEnviarEmail: 'Send by Email',
      alerta: ' Please check that all fields are filled correctly.'
    }
  };

  // --- TRANSFORMACIONES LIMPIAS (UI/UX) ---
  capitalizarNombre() {
    const control = this.contactoForm.get('nombre');
    if (control?.value) {
      const transformado = control.value.split(' ').map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ');
      control.setValue(transformado);
    }
  }

  aMinusculas() {
    const control = this.contactoForm.get('email');
    if (control?.value) {
      control.setValue(control.value.toLowerCase());
    }
  }

  capitalizarMensaje() {
    const control = this.contactoForm.get('mensaje');
    if (control?.value) {
      const transformado = control.value.charAt(0).toUpperCase() + control.value.slice(1);
      control.setValue(transformado);
    }
  }

  enviarWhatsApp() {
    // Si el formulario es inválido, marcamos todo como "tocado" para que la UI muestre los errores
    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      alert(this.textos[this.langService.idiomaActual].alerta);
      return;
    }

    // Extraemos los valores limpios directamente del formulario
    const { nombre, email, servicio, mensaje } = this.contactoForm.value;

    const texto = ` *Nuevo Lead - MásSoftware*\n\n*Nombre:* ${nombre}\n*Correo:* ${email}\n*Servicio:* ${servicio}\n\n*Detalles del Proyecto:*\n${mensaje}`;
    const numeroDestino = '573117899331'; 
    
    const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');

    // Reseteamos el formulario y volvemos a poner el select en su estado inicial
    this.contactoForm.reset({ servicio: 'No especificado' });
  }

  async enviarFormulario() {
    // Si el formulario es inválido, marcamos todo como "tocado" para que la UI muestre los errores
    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      alert(this.textos[this.langService.idiomaActual].alerta);
      return;
    }

    // Extraemos los valores limpios directamente del formulario
    const { nombre, email, servicio, mensaje } = this.contactoForm.value;

    try {
      const result = await this.emailService.sendContactForm({
        nombre: nombre || '',
        email: email || '',
        servicio: servicio || '',
        mensaje: mensaje || '',
      });

      if (result.success) {
        alert(
          this.langService.idiomaActual === 'es'
            ? 'Correo enviado exitosamente. Nos contactaremos pronto.'
            : 'Email sent successfully. We will contact you soon.'
        );
        this.contactoForm.reset({ servicio: 'No especificado' });
      } else {
        alert(
          this.langService.idiomaActual === 'es'
            ? 'Error al enviar el correo. Intenta nuevamente o usa WhatsApp.'
            : 'Error sending email. Try again or use WhatsApp.'
        );
      }
    } catch (error) {
      console.error('Error:', error);
      alert(
        this.langService.idiomaActual === 'es'
          ? 'Error al enviar el correo.'
          : 'Error sending email.'
      );
    }
  }

  // --- FUNCIÓN DEL ARQUITECTO IA (Mantenida sin cambios) ---
  // async consultarArquitectoIA(idea: string) {
   //if (!idea) {
     // alert("Por favor, cuéntanos tu idea en el cuadro de texto primero.");
      //return;
    //}

   // this.cargandoIA = true;
   // this.respuestaIA = null;
   // console.log("Enviando idea a la IA: ", idea);

   // try {
     // const respuesta = await fetch('http://127.0.0.1:8000/api/arquitecto', {
      //  method: 'POST',
       // headers: { 'Content-Type': 'application/json' },
      //  body: JSON.stringify({ mensaje: idea })
    //  });

    //  const estimacion = await respuesta.json();
      
    //  this.respuestaIA = estimacion;
    //  this.cargandoIA = false;
    //  console.log("🤖 RESPUESTA DEL ARQUITECTO VIRTUAL:", estimacion);

   // } catch (error) {
   //   console.error("Error al conectar con la IA:", error);
    //  this.cargandoIA = false;
   //   alert("Hubo un error de conexión con el Arquitecto Virtual. Revisa que el servidor Python esté encendido.");
   // }
 // }
}//