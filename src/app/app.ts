import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Hero } from './components/hero/hero';
import { Projects } from './components/projects/projects';
import { Portfolio } from './components/portfolio/portfolio';
import { Services } from './components/services/services';
import { Process } from './components/process/process';
import { Contact } from './components/contact/contact';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  
imports: [Header, Hero, Portfolio, Process, Services, Contact, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('massoftware');
}