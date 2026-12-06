/*
References:
- INFR3120 Week 12 Recorded Lecture 
- Week 12 posted links and material
*/

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// import reusable layout components
import { Header } from './partials/header/header';
import { Footer } from './partials/footer/footer';
import { MainNav } from './partials/main-nav/main-nav';

@Component({
  imports: [RouterOutlet, Header, Footer, MainNav],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Curate');
}
