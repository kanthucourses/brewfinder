import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent {
  features = [
    { icon:'fas fa-map-location-dot', title:'Location-Smart Search',  desc:'Real-time proximity detection — find shops within walking distance, cycling range, or anywhere in the city.' },
    { icon:'fas fa-star',             title:'Verified Ratings',        desc:'Ratings from real visitors — ambience, coffee quality, Wi-Fi speed, and seating comfort all rated separately.' },
    { icon:'fas fa-clock',            title:'Live Open Hours',         desc:"Know if a shop is open right now before you step out. Hours sync daily so you're never disappointed." },
    { icon:'fas fa-filter',           title:'Vibe Filtering',          desc:'Filter by atmosphere — study-friendly, pet-friendly, outdoor seating, live music, and much more.' },
    { icon:'fas fa-mug-hot',          title:'Specialty Menus',         desc:'Browse signature drinks and food menus before you arrive so you already know your order.' },
    { icon:'fas fa-heart',            title:'Save Favourites',         desc:'Build your personal coffee map. Save shops, add notes, and share your curated list with friends.' },
  ];
}