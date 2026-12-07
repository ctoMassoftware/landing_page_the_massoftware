import { Injectable, signal, computed } from '@angular/core';
import { AppTexts, Language } from '../models/language.model';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly _currentLanguage = signal<Language>('es');

  readonly currentLanguage = this._currentLanguage.asReadonly();

  get idiomaActual(): Language {
    return this._currentLanguage();
  }

  set idiomaActual(lang: Language) {
    this._currentLanguage.set(lang);
  }

  private readonly translations: Record<Language, AppTexts> = {
    es: {
      header: {
        inicio: 'Inicio',
        proceso: 'Proceso',
        servicios: 'Servicios',
        cotizacion: 'Cotización',
        iniciar: 'Iniciar Proyecto',
        btnLang: 'ESP',
      },
      hero: {
        badge: 'Enfoque AI-First',
        linea1: 'Diseñamos experiencias.',
        linea2: '',
        resalte: 'Desarrollamos Soluciones.',
        linea3: 'Creamos futuro.',
        subtitulo:
          'Desarrollo de software a medida, apps móviles y ecosistemas web impulsados por Inteligencia Artificial.',
        boton: 'Iniciar un proyecto',
      },
      portfolio: {
        badge: 'Nuestros Clientes',
        titulo: 'Marcas que confían en',
      },
      process: {
        badge: 'Nuestra Metodología',
        titulo1: 'Del concepto a la',
        tituloResalte: 'realidad digital',
        subtitulo:
          'Detrás de cada solución existe una metodología de ingeniería cuidadosamente diseñada, que integra planificación, precisión y transparencia para alcanzar resultados de alto nivel.',
        paso1Titulo: 'Descubrimiento y Arquitectura',
        paso1Desc:
          'No escribimos una sola línea de código sin entender tu negocio. Analizamos tus procesos, definimos los requerimientos y diseñamos la arquitectura de bases de datos y servidores.',
        paso2Titulo: 'Diseño UI/UX (Prototipado)',
        paso2Desc:
          'Creamos interfaces de alta fidelidad. Podrás navegar y sentir cómo funcionará tu aplicación antes de empezar el desarrollo. Si no te enamora, lo ajustamos.',
        paso3Titulo: 'Desarrollo AI-First (Sprints)',
        paso3Desc:
          'Construimos tu software utilizando metodologías ágiles. Te entregamos avances funcionales cada dos semanas, utilizando código limpio, seguro y potenciado por IA.',
        paso4Titulo: 'Despliegue y Evolución',
        paso4Desc:
          'Lanzamos el sistema a producción con pruebas rigurosas. Pero no te abandonamos ahí: monitoreamos el rendimiento y escalamos la infraestructura según el crecimiento de tu empresa.',
      },
      services: {
        titulo1: 'El ADN',
        subtitulo: 'Soluciones de alto rendimiento diseñadas para escalar.',
        srv1Titulo: 'Ecosistemas Web',
        srv1Desc:
          'Sitios web modernos, rápidos y optimizados. Interfaces que enamoran al usuario y código limpio que le gusta a Google.',
        srv1Feat1: 'Enfoque AI-First',
        srv1Feat2: 'Landing Pages & E-commerce',
        srv2Titulo: 'Apps Móviles',
        srv2Desc:
          'Lleva tu negocio al bolsillo de tus clientes. Aplicaciones ágiles con la mejor experiencia de usuario nativa.',
        srv2Feat1: 'iOS & Android',
        srv2Feat2: 'UI/UX Premium',
        srv3Titulo: 'Software a Medida',
        srv3Desc:
          'Sistemas robustos personalizados que se adaptan exactamente a la lógica y procesos únicos de tu empresa.',
        srv3Feat1: 'Arquitectura Escalable',
        srv3Feat2: 'Automatización de Procesos',
      },
      contact: {
        badge: 'Hablemos de tu proyecto',
        titulo1: '¿Listo para dar el',
        tituloResalte: 'siguiente paso?',
        sub1: 'Cuéntanos sobre tu idea y te enviaremos una propuesta técnica y económica en menos de ',
        sub2: '24 horas',
        metodo: 'Email Directo',
        lblNombre: 'Nombre Completo',
        plcNombre: 'Ej. Juan Pérez',
        errNombre: 'Tu nombre completo es requerido (mínimo 3 caracteres).',
        lblEmail: 'Correo Electrónico',
        plcEmail: 'juan@empresa.com',
        errEmail: 'Por favor ingresa un correo electrónico válido.',
        lblServicio: 'Servicio de Interés',
        optDefault: 'Selecciona una opción...',
        opt1: 'Ecosistema Web & AI',
        opt2: 'App Móvil (iOS/Android)',
        opt3: 'Software a Medida',
        lblMensaje: 'Cuéntanos tu idea',
        plcMensaje: 'Describe brevemente tu proyecto, objetivos y funcionalidades...',
        errMensaje: 'Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres).',
        btnCotizar: 'Solicitar Cotización',
        btnEnviarEmail: 'Enviar por Correo',
        alerta: 'Por favor, revisa que todos los campos estén llenos correctamente.',
      },
      footer: {
        eslogan: 'Hacemos mejor software, más rápido y al alcance de todos!',
        titContacto: 'Contacto',
        titEnlaces: 'Enlaces Rápidos',
        enlace1: 'Inicio',
        enlace2: 'Proceso',
        enlace3: 'Servicios',
        enlace4: 'Cotización',
        copyright: '© 2026 MásSoftware. Todos los derechos reservados.',
      },
    },
    en: {
      header: {
        inicio: 'Home',
        proceso: 'Process',
        servicios: 'Services',
        cotizacion: 'Quote',
        iniciar: 'Start Project',
        btnLang: 'ENG',
      },
      hero: {
        badge: 'AI-First Approach',
        linea1: "We don't build pages.",
        linea2: 'We build the',
        resalte: 'digital future',
        linea3: 'of your company.',
        subtitulo:
          'Custom software development, mobile apps, and web ecosystems driven by Artificial Intelligence.',
        boton: 'Start a project',
      },
      portfolio: {
        badge: 'Our Clients',
        titulo: 'Brands that trust',
      },
      process: {
        badge: 'Our Methodology',
        titulo1: 'From concept to',
        tituloResalte: 'digital reality',
        subtitulo:
          "A structured, transparent engineering process designed to guarantee your system's success.",
        paso1Titulo: 'Discovery & Architecture',
        paso1Desc:
          "We don't write a single line of code without understanding your business. We analyze your processes, define requirements, and design the database and server architecture.",
        paso2Titulo: 'UI/UX Design (Prototyping)',
        paso2Desc:
          "We create high-fidelity interfaces. You will be able to navigate and feel how your app will work before development begins. If you don't love it, we adjust it.",
        paso3Titulo: 'AI-First Development (Sprints)',
        paso3Desc:
          'We build your software using agile methodologies. We deliver functional progress every two weeks, using clean, secure, and AI-powered code.',
        paso4Titulo: 'Deployment & Evolution',
        paso4Desc:
          "We launch the system to production with rigorous testing. But we don't abandon you there: we monitor performance and scale infrastructure according to your company's growth.",
      },
      services: {
        titulo1: 'The DNA of',
        subtitulo: 'High-performance solutions designed to scale.',
        srv1Titulo: 'Web Ecosystems',
        srv1Desc:
          'Modern, fast, and optimized websites. Interfaces that users love and clean code that Google likes.',
        srv1Feat1: 'AI-First Approach',
        srv1Feat2: 'Landing Pages & E-commerce',
        srv2Titulo: 'Mobile Apps',
        srv2Desc:
          "Take your business into your clients' pockets. Agile applications with the best native user experience.",
        srv2Feat1: 'iOS & Android',
        srv2Feat2: 'Premium UI/UX',
        srv3Titulo: 'Custom Software',
        srv3Desc:
          "Robust custom systems tailored exactly to your company's unique logic and processes.",
        srv3Feat1: 'Scalable Architecture',
        srv3Feat2: 'Process Automation',
      },
      contact: {
        badge: "Let's talk about your project",
        titulo1: 'Ready to take the',
        tituloResalte: 'next step?',
        sub1: 'Tell us about your idea and we will send you a technical and economic proposal in less than ',
        sub2: '24 hours',
        metodo: 'Direct Email',
        lblNombre: 'Full Name',
        plcNombre: 'e.g. John Doe',
        errNombre: 'Your full name is required (minimum 3 characters).',
        lblEmail: 'Email Address',
        plcEmail: 'john@company.com',
        errEmail: 'Please enter a valid email address.',
        lblServicio: 'Service of Interest',
        optDefault: 'Select an option...',
        opt1: 'Web Ecosystem & AI',
        opt2: 'Mobile App (iOS/Android)',
        opt3: 'Custom Software',
        lblMensaje: 'Tell us your idea',
        plcMensaje: 'Briefly describe your project, objectives, and features...',
        errMensaje: 'Tell us a bit more about your project (minimum 10 characters).',
        btnCotizar: 'Request a Quote',
        btnEnviarEmail: 'Send by Email',
        alerta: 'Please check that all fields are filled correctly.',
      },
      footer: {
        eslogan: 'We build better software, faster, and accessible to everyone!',
        titContacto: 'Contact',
        titEnlaces: 'Quick Links',
        enlace1: 'Home',
        enlace2: 'Process',
        enlace3: 'Services',
        enlace4: 'Quote',
        copyright: '© 2026 MásSoftware. All rights reserved.',
      },
    },
  };

  /**
   * Computed reactive dictionary for current language
   */
  readonly texts = computed<AppTexts>(() => this.translations[this._currentLanguage()]);

  get t(): AppTexts {
    return this.translations[this._currentLanguage()];
  }

  toggleLanguage(): void {
    this._currentLanguage.update((lang) => (lang === 'es' ? 'en' : 'es'));
  }

  setLanguage(lang: Language): void {
    this._currentLanguage.set(lang);
  }
}
