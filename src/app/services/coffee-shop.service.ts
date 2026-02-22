import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CoffeeShop } from '../models/shop.model';

@Injectable({ providedIn: 'root' })
export class CoffeeShopService {
  private shops: CoffeeShop[] = [
    { name:'Espresso Heaven',    specialty:'Single Origin',         rating:4.8, reviews:342, location:'Downtown District',  distance:'0.5 km', hours:'6 AM – 10 PM',   open:true,  tags:'espresso downtown single origin' },
    { name:'Bean There',         specialty:'Filter Coffee',         rating:4.6, reviews:215, location:'Business Park',      distance:'1.2 km', hours:'7 AM – 8 PM',    open:true,  tags:'filter coffee light roast' },
    { name:'The Daily Brew',     specialty:'Cold Brew',             rating:4.5, reviews:198, location:'Arts District',      distance:'2.1 km', hours:'8 AM – 9 PM',    open:true,  tags:'cold brew medium arts' },
    { name:'Coffee Sanctuary',   specialty:'Latte Art',             rating:4.9, reviews:456, location:'Marina Area',        distance:'1.8 km', hours:'6:30 AM – 11 PM',open:true,  tags:'latte art medium marina' },
    { name:'Brew & Co',          specialty:'Pastry Pairing',        rating:4.4, reviews:167, location:'Residential Zone',   distance:'0.8 km', hours:'7:30 AM – 7 PM', open:false, tags:'pastry light roast residential' },
    { name:'Grind Masters',      specialty:'Custom Roasts',         rating:4.7, reviews:289, location:'Tech Hub',           distance:'1.5 km', hours:'6 AM – 9 PM',    open:true,  tags:'custom roast medium-dark espresso' },
    { name:'Velvet Espresso',    specialty:'Espresso Bar',          rating:4.8, reviews:374, location:'Old Quarter',        distance:'0.7 km', hours:'7 AM – 9 PM',    open:true,  tags:'espresso dark old quarter' },
    { name:'The Roast Room',     specialty:'Pour Over',             rating:4.6, reviews:230, location:'Northside',          distance:'2.5 km', hours:'8 AM – 8 PM',    open:true,  tags:'pour over light roast filter' },
    { name:'Midnight Mocha',     specialty:'Late Night',            rating:4.5, reviews:180, location:'City Centre',        distance:'1.1 km', hours:'10 AM – 2 AM',   open:true,  tags:'mocha medium-dark late night downtown' },
    { name:'Drip District',      specialty:'Cold Brew',             rating:4.7, reviews:310, location:'Downtown',           distance:'0.3 km', hours:'7 AM – 9 PM',    open:true,  tags:'cold brew medium downtown' },
    { name:'Cortado Club',       specialty:'Cortado & Flat White',  rating:4.9, reviews:510, location:'Arts District',      distance:'1.9 km', hours:'6 AM – 8 PM',    open:true,  tags:'cortado flat white medium espresso arts' },
    { name:'The Green Bean',     specialty:'Raw & Light Roasted',   rating:4.3, reviews:120, location:'Eco District',       distance:'3.2 km', hours:'8 AM – 6 PM',    open:true,  tags:'raw green light roast eco' },
  ];

  search(query: string): Observable<CoffeeShop[]> {
    const q = query.toLowerCase();
    return of(this.shops.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q) ||
      s.specialty.toLowerCase().includes(q) ||
      s.tags.includes(q)
    ));
  }
}