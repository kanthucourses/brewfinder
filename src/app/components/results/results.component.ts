import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoffeeShopService } from '../../services/coffee-shop.service';
import { CoffeeShop } from '../../models/shop.model';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnChanges {
  @Input() query  = '';
  @Input() visible = false;

  results: CoffeeShop[] = [];

  constructor(private svc: CoffeeShopService) {}

  ngOnChanges() {
    if (this.query) {
      this.svc.search(this.query).subscribe(r => this.results = r);
    }
  }

  stars(r: number): string {
    return '★'.repeat(Math.floor(r)) + (r % 1 >= .5 ? '★' : '');
  }
}