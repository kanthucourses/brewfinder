import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  @Output() searched = new EventEmitter<string>();

  searchQuery = '';
  shopCount   = 0;
  reviewCount = 0;
  cityCount   = 0;
  beanTicker  = 200000 + Math.floor(Math.random() * 50000);

  private tickerInterval: any;

  hints = ['Downtown', 'Espresso', 'Cold Brew', 'Latte Art'];

  ngOnInit() {
    this.animateCounters();
    this.tickerInterval = setInterval(() => {
      this.beanTicker += Math.floor(Math.random() * 12 + 3);
    }, 700);
  }

  ngOnDestroy() { clearInterval(this.tickerInterval); }

  private animateCounters() {
    this.animCount('shopCount',   2400, 1800);
    this.animCount('reviewCount', 18000, 1800);
    this.animCount('cityCount',   40,  1800);
  }

  private animCount(key: 'shopCount'|'reviewCount'|'cityCount', target: number, dur: number) {
    const start = performance.now();
    const step = (ts: number) => {
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      (this as any)[key] = Math.round(ease * target);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  search() {
    if (this.searchQuery.trim()) this.searched.emit(this.searchQuery.trim());
  }

  quickSearch(term: string) {
    this.searchQuery = term;
    this.searched.emit(term);
  }

  onKey(e: KeyboardEvent) { if (e.key === 'Enter') this.search(); }
}