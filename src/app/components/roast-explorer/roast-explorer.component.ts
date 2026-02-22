import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BeanPhysicsService } from '../../services/bean-physics.service';

interface Roast {
  name: string; temp: string; color: string; bar: number;
  icon: [number,number,number]; tag: string;
}

@Component({
  selector: 'app-roast-explorer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './roast-explorer.component.html',
  styleUrls: ['./roast-explorer.component.scss']
})
export class RoastExplorerComponent {
  @Output() roastSearch = new EventEmitter<string>();

  roasts: Roast[] = [
    { name:'Green / Raw',   temp:'Below 200°C', color:'#6a9a3a', bar:10,  icon:[110,145,60], tag:'raw' },
    { name:'Light Roast',   temp:'193–205°C',   color:'#c8a060', bar:35,  icon:[190,155,90], tag:'light roast' },
    { name:'Medium Roast',  temp:'210–220°C',   color:'#b07835', bar:60,  icon:[155,100,50], tag:'medium' },
    { name:'Medium-Dark',   temp:'225–230°C',   color:'#8a5020', bar:80,  icon:[110,65,25],  tag:'medium-dark' },
    { name:'Dark / Espresso', temp:'240°C+',    color:'#4a1a08', bar:100, icon:[55,25,8],    tag:'espresso' },
  ];

  constructor(private beanSvc: BeanPhysicsService) {}

  selectRoast(roast: Roast, event: MouseEvent) {
    this.roastSearch.emit(roast.tag);
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    this.beanSvc.burst(rect.left + rect.width/2, rect.top + rect.height/2, 10);
  }

  beanSvg(rgb: [number,number,number]): string {
    const [r,g,b] = rgb;
    const hi = `rgb(${Math.min(r+60,255)},${Math.min(g+50,255)},${Math.min(b+40,255)})`;
    const mid = `rgb(${r},${g},${b})`;
    const lo = `rgb(${Math.max(r-40,0)},${Math.max(g-30,0)},${Math.max(b-20,0)})`;
    const cr = `rgb(${Math.max(r-55,0)},${Math.max(g-45,0)},${Math.max(b-30,0)})`;
    return `<svg viewBox="-14 -22 28 44" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rg${r}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${hi}"/>
          <stop offset="45%" stop-color="${mid}"/>
          <stop offset="100%" stop-color="${lo}"/>
        </radialGradient>
      </defs>
      <filter id="sh${r}"><feDropShadow dx="1" dy="2" stdDeviation="2" flood-opacity="0.5"/></filter>
      <path d="M0,-21 C12.6,-14.7 12.6,14.7 0,21 C-12.6,14.7 -12.6,-14.7 0,-21 Z"
            fill="url(#rg${r})" filter="url(#sh${r})"/>
      <path d="M0,-17.6 C2.5,-4.2 2.5,4.2 0,17.6" fill="none"
            stroke="${cr}" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="-3.5" cy="-11.6" rx="2.1" ry="1.4" transform="rotate(-20)"
               fill="rgba(255,255,255,0.13)"/>
    </svg>`;
  }
}