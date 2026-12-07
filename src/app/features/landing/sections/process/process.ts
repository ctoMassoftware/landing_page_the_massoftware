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
  selector: 'app-process',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.html',
  styleUrl: './process.css',
})
export class Process implements AfterViewInit, OnDestroy {
  readonly langService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('processSection') processSection!: ElementRef<HTMLElement>;
  @ViewChild('processHeader') processHeader!: ElementRef<HTMLElement>;
  @ViewChild('processGrid') processGrid!: ElementRef<HTMLElement>;

  private ctx?: gsap.Context;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    registerGsapPlugins(true);

    this.ctx = gsap.context(() => {
      // 1. Animación GSAP de entrada sincronizada para el header de proceso
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: this.processHeader.nativeElement,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      headerTl
        .from(this.processHeader.nativeElement.querySelector('.section-badge'), {
          y: -20,
          opacity: 0,
          scale: 0.85,
          filter: 'blur(8px)',
          duration: 0.7,
          ease: 'back.out(1.7)',
        })
        .from(
          this.processHeader.nativeElement.querySelector('.section-title'),
          {
            x: -45,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.4'
        )
        .from(
          this.processHeader.nativeElement.querySelector('.section-subtitle'),
          {
            x: 45,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.7'
        );

      // 2. Animación de tarjetas con pin scroll en escritorio
      const cards = gsap.utils.toArray<HTMLElement>('.process-card');
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        gsap.set(cards, {
          y: (index) => index * 130,
        });

        gsap.to(cards, {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: this.processGrid.nativeElement,
            start: 'top 2%',
            end: '+=1000',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    }, this.processSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
