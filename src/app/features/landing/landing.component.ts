import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { Portfolio } from './sections/portfolio/portfolio';
import { Process } from './sections/process/process';
import { Services } from './sections/services/services';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-landing',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, Portfolio, Process, Services, Contact],
  template: `
    <app-hero></app-hero>
    <app-portfolio></app-portfolio>
    <app-process></app-process>
    <app-services></app-services>
    <app-contact></app-contact>
  `,
})
export class LandingComponent {}
