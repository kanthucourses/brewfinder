import { Injectable, NgZone } from '@angular/core';

interface Particle {
  l: number; x: number; y: number; r: number;
  vx: number; vy: number; col: string;
  a: number; ta?: number; life: number; max?: number;
  ts?: number; td?: number;
}

@Injectable({ providedIn: 'root' })
export class BgParticlesService {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private pts: Particle[] = [];
  private mouse = { x: -999, y: -999 };
  private W = 0; private H = 0;
  private animId = 0;

  constructor(private ngZone: NgZone) {}

  init(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    window.addEventListener('resize', () => { this.resize(); this.boot(); });
    window.addEventListener('mousemove', e => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; });
    this.boot();
    this.ngZone.runOutsideAngular(() => this.loop());
  }

  private resize() {
    this.W = this.canvas.width = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
  }

  private mk(layer: number): Particle {
    const pal = ['#d47c4a','#e8995d','#f5e6d3','#b05a20','#c9703a'];
    if (layer === 0) return { l:0, x:Math.random()*this.W, y:Math.random()*this.H, r:80+Math.random()*100, vx:(Math.random()-.5)*.15, vy:(Math.random()-.5)*.15, col:`rgba(212,124,74,${.02+Math.random()*.04})`, a:1, life:1 };
    if (layer === 1) return { l:1, x:Math.random()*this.W, y:this.H+5, r:2+Math.random()*4, vx:(Math.random()-.5)*.5, vy:-(0.3+Math.random()*.8), col:pal[0|Math.random()*pal.length], a:0, ta:.5+Math.random()*.4, life:0, max:180+Math.random()*320 };
    return { l:2, x:Math.random()*this.W, y:Math.random()*this.H, r:.7+Math.random()*1.6, vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25, col:`rgba(245,230,211,${.08+Math.random()*.3})`, ts:.012+Math.random()*.025, td:1, a:Math.random(), life:1 };
  }

  private boot() {
    this.pts = [];
    for (let i=0; i<7; i++) this.pts.push(this.mk(0));
    for (let i=0; i<50; i++) this.pts.push(this.mk(1));
    for (let i=0; i<70; i++) this.pts.push(this.mk(2));
  }

  private draw(p: Particle) {
    const cx = this.ctx;
    cx.save();
    if (p.l === 0) {
      cx.filter = 'blur(50px)'; cx.fillStyle = p.col;
      cx.beginPath(); cx.arc(p.x,p.y,p.r,0,Math.PI*2); cx.fill();
    } else if (p.l === 1) {
      cx.globalAlpha = p.a;
      const g = cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
      g.addColorStop(0,p.col); g.addColorStop(.45,p.col.replace(/[\d.]+\)$/,'.2)')); g.addColorStop(1,'transparent');
      cx.fillStyle=g; cx.beginPath(); cx.arc(p.x,p.y,p.r*4,0,Math.PI*2); cx.fill();
      cx.globalAlpha=Math.min(p.a*1.6,1); cx.fillStyle=p.col; cx.beginPath(); cx.arc(p.x,p.y,p.r,0,Math.PI*2); cx.fill();
    } else {
      cx.globalAlpha=p.a; cx.fillStyle=p.col; cx.beginPath(); cx.arc(p.x,p.y,p.r,0,Math.PI*2); cx.fill();
    }
    cx.restore();
  }

  private update(p: Particle): boolean {
    if (p.l===0) {
      const dx=p.x-this.mouse.x,dy=p.y-this.mouse.y,d=Math.hypot(dx,dy);
      if(d<220){p.vx+=(dx/d)*.05;p.vy+=(dy/d)*.05;}
      p.vx*=.994;p.vy*=.994;p.x+=p.vx;p.y+=p.vy;
      if(p.x<-p.r)p.x=this.W+p.r; if(p.x>this.W+p.r)p.x=-p.r;
      if(p.y<-p.r)p.y=this.H+p.r; if(p.y>this.H+p.r)p.y=-p.r;
      return true;
    }
    if (p.l===1) {
      p.life++;
      p.a = p.life<30 ? p.life/30*p.ta! : p.life>p.max!-30 ? (p.max!-p.life)/30*p.ta! : p.ta!;
      const dx=this.mouse.x-p.x,dy=this.mouse.y-p.y,d=Math.hypot(dx,dy);
      if(d<160&&d>0){p.vx+=dx/d*.012;p.vy+=dy/d*.012;}
      p.vx*=.982;p.vy*=.982;p.x+=p.vx;p.y+=p.vy;
      return p.life<p.max!&&p.y>-20;
    }
    p.a! += p.ts! * p.td!;
    if(p.a!>.8){p.a=.8;p.td=-1;} if(p.a!<.04){p.a=.04;p.td=1;}
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=this.W;if(p.x>this.W)p.x=0;if(p.y<0)p.y=this.H;if(p.y>this.H)p.y=0;
    return true;
  }

  private loop() {
    this.ctx.clearRect(0,0,this.W,this.H);
    this.pts = this.pts.filter(p => { const ok=this.update(p); if(ok) this.draw(p); return ok; });
    if(this.pts.filter(p=>p.l===1).length<50) this.pts.push(this.mk(1));
    this.animId = requestAnimationFrame(() => this.loop());
  }

  destroy() { cancelAnimationFrame(this.animId); }
}