import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from '../../../../core/services/language.service';
import { gsap, registerGsapPlugins } from '../../../../shared/animations/gsap.helper';

@Component({
  selector: 'app-services',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements AfterViewInit, OnDestroy {
  readonly langService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('servicesSection') servicesSection!: ElementRef<HTMLElement>;
  @ViewChild('servicesHeader') servicesHeader!: ElementRef<HTMLElement>;
  @ViewChild('servicesGrid') servicesGrid!: ElementRef<HTMLElement>;

  private ctx?: gsap.Context;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    registerGsapPlugins(true);

    this.ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-card');
      const icons = gsap.utils.toArray<HTMLElement>('.card-icon');

      // --- 1. APARICIÓN HOLOGRÁFICA 3D CON SCROLLTRIGGER ---
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: this.servicesSection.nativeElement,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
      });

      // Entrada suave de la cabecera
      tl.from(this.servicesHeader.nativeElement, {
        y: 40,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.9,
        ease: 'power3.out',
      });

      // Despliegue 3D de las tarjetas en abanico
      cards.forEach((card, i) => {
        const rotY = i === 0 ? 25 : i === 2 ? -25 : 0;
        const offsetX = i === 0 ? -45 : i === 2 ? 45 : 0;

        tl.from(
          card,
          {
            y: 80,
            x: offsetX,
            rotationY: rotY,
            rotationX: 18,
            transformPerspective: 1100,
            opacity: 0,
            scale: 0.88,
            filter: 'blur(8px)',
            duration: 1.1,
            ease: 'back.out(1.5)',
          },
          i === 0 ? '-=0.5' : '-=0.85'
        );
      });

      // Pop elástico de los iconos
      tl.from(
        icons,
        {
          scale: 0,
          rotation: -45,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'elastic.out(1, 0.6)',
        },
        '-=0.7'
      );

      // Cascada de items destacados
      tl.from(
        '.service-features li',
        {
          x: -18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
        },
        '-=0.5'
      );

      // --- 2. LEVITACIÓN AMBIENTAL CONTINUA EN ICONOS ---
      icons.forEach((icon, i) => {
        gsap.to(icon, {
          y: -7,
          duration: 2.2 + i * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // --- 3. PARALLAX 3D TILT INTERACTIVO CON EL MOUSE (DESKTOP) ---
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        cards.forEach((card) => {
          const icon = card.querySelector<HTMLElement>('.card-icon');
          const glow = card.querySelector<HTMLElement>('.card-glow-reflection');

          const onMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -11;
            const rotateY = ((x - centerX) / centerX) * 11;

            gsap.to(card, {
              rotationX: rotateX,
              rotationY: rotateY,
              transformPerspective: 900,
              transformOrigin: 'center center',
              duration: 0.35,
              ease: 'power1.out',
            });

            if (icon) {
              gsap.to(icon, {
                x: (x - centerX) * 0.09,
                y: (y - centerY) * 0.09,
                duration: 0.28,
                ease: 'power1.out',
              });
            }

            if (glow) {
              gsap.to(glow, {
                opacity: 1,
                left: x,
                top: y,
                duration: 0.15,
                ease: 'power1.out',
              });
            }
          };

          const onMouseLeave = () => {
            gsap.to(card, {
              rotationX: 0,
              rotationY: 0,
              scale: 1,
              duration: 0.8,
              ease: 'power2.out',
            });

            if (icon) {
              gsap.to(icon, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
              });
            }

            if (glow) {
              gsap.to(glow, {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
              });
            }
          };

          card.addEventListener('mousemove', onMouseMove);
          card.addEventListener('mouseleave', onMouseLeave);
        });
      });
    }, this.servicesSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
