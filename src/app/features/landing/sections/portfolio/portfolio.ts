import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

export interface ClientLogo {
  name: string;
  src: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  readonly langService = inject(LanguageService);

  readonly logos: ClientLogo[] = [
    { name: 'THE DETAILER', src: '/logo-detailer.png' },
    { name: 'Dinastía Sabor y Tradición', src: '/logo-dinastia(1).png' },
    { name: 'El Agricultor', src: '/logo-agricultor(1).png' },
    { name: 'Restbar', src: '/Restbar.png' },
    { name: 'Lavpark', src: '/lavpark.png' },
  ];
}
