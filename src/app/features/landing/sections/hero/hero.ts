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
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit, OnDestroy {
  readonly langService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('heroSection') heroSection!: ElementRef<HTMLElement>;
  @ViewChild('heroContent') heroContent!: ElementRef<HTMLElement>;

  private animationContext?: gsap.Context;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    registerGsapPlugins(true);

    this.animationContext = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: this.heroSection.nativeElement,
            start: 'top top',
            end: '+=600',
            scrub: 1.5,
          },
        });

        // Contenido central
        tl.to(
          this.heroContent.nativeElement,
          {
            scale: 0.5,
            ease: 'none',
          },
          0,
        );

        // Imagen izquierda
        tl.to(
          '.hero__pillar--left',
          {
            x: -100,
            opacity: 0.5,
            ease: 'none',
          },
          0,
        );

        // Imagen derecha
        tl.to(
          '.hero__pillar--right',
          {
            x: 100,
            opacity: 0.5,
            ease: 'none',
          },
          0,
        );
      });
    }, this.heroSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
