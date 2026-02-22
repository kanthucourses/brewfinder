import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { BeanCanvasComponent } from './components/bean-canvas/bean-canvas.component';
import { RoastExplorerComponent } from './components/roast-explorer/roast-explorer.component';
import { FeaturesComponent } from './components/features/features.component';
import { ResultsComponent } from './components/results/results.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    BeanCanvasComponent,
    RoastExplorerComponent,
    FeaturesComponent,
    ResultsComponent,
  ],
  template: `
    <app-bean-canvas></app-bean-canvas>
    <app-header></app-header>
    <app-hero (searched)="onSearch($event)"></app-hero>
    <app-roast-explorer (roastSearch)="onSearch($event)"></app-roast-explorer>
    <app-features></app-features>
    <app-results [query]="query" [visible]="showResults"></app-results>
    <footer>
      <p>© 2024 <a href="#">BrewFinder</a> · Crafted with ☕ for coffee lovers everywhere</p>
    </footer>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  query = '';
  showResults = false;

  onSearch(q: string) {
    this.query = q;
    this.showResults = !!q;
  }
}