import { Injectable, NgZone } from '@angular/core';

export interface Bean {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  angle: number; spin: number;
  roast: number; roastSpeed: number;
  alpha: number;
  life: number; maxLife: number;
  towardCup: boolean;
  spiralAngle: number; spiralSpeed: number; spiralRadius: number;
  wobble: number; wobbleSpeed: number;
}

@Injectable({ providedIn: 'root' })
export class BeanPhysicsService {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private beans: Bean[] = [];
  private mouse = { x: -999, y: -999 };
  private W = 0; private H = 0;
  private cupX = 0; private cupY = 0;
  private animId = 0;

  constructor(private ngZone: NgZone) {}

  init(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', e => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; });
    window.addEventListener('click', e => this.burst(e.clientX, e.clientY, 12));
    this.initBeans();
    this.ngZone.runOutsideAngular(() => this.loop());
  }

  private resize() {
    this.W = this.canvas.width = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
    this.cupX = this.W / 2;
    this.cupY = this.H * 0.42;
  }

  private roastColor(t: number): [number, number, number] {
    const stops: [number, [number,number,number]][] = [
      [0.00, [110,140, 60]],
      [0.25, [190,155, 90]],
      [0.50, [155,100, 50]],
      [0.75, [110, 65, 25]],
      [1.00, [ 55, 25,  8]],
    ];
    let a = stops[0][1], b = stops[0][1], f = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      if (t >= stops[i][0] && t <= stops[i+1][0]) {
        f = (t - stops[i][0]) / (stops[i+1][0] - stops[i][0]);
        a = stops[i][1]; b = stops[i+1][1]; break;
      }
    }
    return [a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f, a[2]+(b[2]-a[2])*f];
  }

  private makeBean(opts: Partial<Bean> & { x?: number; y?: number } = {}): Bean {
    return {
      x: opts.x ?? Math.random() * this.W,
      y: opts.y ?? -20,
      vx: opts.vx ?? (Math.random() - .5) * 2.5,
      vy: opts.vy ?? (.3 + Math.random() * .6),
      size: opts.size ?? (6 + Math.random() * 10),
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - .5) * .06,
      roast: opts.roast ?? Math.random(),
      roastSpeed: .0002 + Math.random() * .0008,
      alpha: 0,
      life: 0,
      maxLife: 400 + Math.random() * 500,
      towardCup: Math.random() > .65,
      spiralAngle: Math.random() * Math.PI * 2,
      spiralSpeed: .025 + Math.random() * .02,
      spiralRadius: 60 + Math.random() * 120,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: .03 + Math.random() * .04,
      ...opts
    } as Bean;
  }

  burst(bx: number, by: number, count: number) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      this.beans.push(this.makeBean({
        x: bx, y: by,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 5 + Math.random() * 9,
        roast: Math.random(),
        towardCup: false,
      }));
    }
  }

  private drawBean(b: Bean) {
    const { x, y, angle, size, roast, alpha } = b;
    const [r, g, bg] = this.roastColor(roast);
    const cx = this.ctx;

    cx.save();
    cx.translate(x, y);
    cx.rotate(angle);
    cx.globalAlpha = alpha;

    const w = size, h = size * 1.6;

    cx.shadowColor = 'rgba(0,0,0,0.45)';
    cx.shadowBlur = 6;
    cx.shadowOffsetX = 2; cx.shadowOffsetY = 3;

    cx.beginPath();
    cx.moveTo(0, -h/2);
    cx.bezierCurveTo( w*.9, -h*.35,  w*.9,  h*.35,  0,  h/2);
    cx.bezierCurveTo(-w*.9,  h*.35, -w*.9, -h*.35,  0, -h/2);
    cx.closePath();

    const grad = cx.createRadialGradient(-w*.25, -h*.2, 0, 0, 0, Math.max(w,h)*.8);
    grad.addColorStop(0, `rgb(${Math.min(r+60,255)},${Math.min(g+50,255)},${Math.min(bg+40,255)})`);
    grad.addColorStop(.45, `rgb(${r},${g},${bg})`);
    grad.addColorStop(1, `rgb(${Math.max(r-40,0)},${Math.max(g-30,0)},${Math.max(bg-20,0)})`);
    cx.fillStyle = grad;
    cx.fill();

    cx.shadowBlur = 0;
    cx.beginPath();
    cx.moveTo(0, -h*.42);
    cx.bezierCurveTo(w*.18, -h*.1, w*.18, h*.1, 0, h*.42);
    cx.strokeStyle = `rgba(${Math.max(r-55,0)},${Math.max(g-45,0)},${Math.max(bg-30,0)},0.65)`;
    cx.lineWidth = size * .095;
    cx.lineCap = 'round';
    cx.stroke();

    cx.beginPath();
    cx.ellipse(-w*.25, -h*.28, w*.15, h*.1, -.4, 0, Math.PI*2);
    cx.fillStyle = `rgba(255,255,255,${0.12 + roast * .04})`;
    cx.fill();

    cx.restore();
  }

  private updateBean(b: Bean): boolean {
    b.life++;
    if (b.alpha < 1) b.alpha = Math.min(b.alpha + .03, 1);
    if (b.life > b.maxLife - 40) b.alpha = Math.max(b.alpha - .025, 0);

    b.roast = Math.min(b.roast + b.roastSpeed, 1);
    b.wobble += b.wobbleSpeed;
    b.angle += b.spin;

    if (b.towardCup) {
      b.spiralAngle += b.spiralSpeed;
      const tx = this.cupX + Math.cos(b.spiralAngle) * b.spiralRadius;
      const ty = this.cupY + Math.sin(b.spiralAngle) * b.spiralRadius * .4;
      b.spiralRadius *= .993;
      b.vx += (tx - b.x) * .04 * .04;
      b.vy += (ty - b.y) * .04 * .04;
      b.vx *= .93; b.vy *= .93;
      if (b.spiralRadius < 8) return false;
    } else {
      b.vy += .04;
      b.vx += Math.sin(b.wobble) * .008;
      const dx = b.x - this.mouse.x, dy = b.y - this.mouse.y;
      const d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) {
        const force = Math.pow((140 - d) / 140, 2) * 2.2;
        b.vx += (dx / d) * force;
        b.vy += (dy / d) * force;
      }
      b.vx *= .985; b.vy *= .985;
    }

    b.x += b.vx; b.y += b.vy;
    return b.y < this.H + 30 && b.life < b.maxLife;
  }

  private initBeans() {
    this.beans = [];
    for (let i = 0; i < 12; i++) {
      const b = this.makeBean({ y: Math.random() * this.H });
      b.alpha = Math.random();
      this.beans.push(b);
    }
  }

  private loop() {
    this.ctx.clearRect(0, 0, this.W, this.H);
    this.beans = this.beans.filter(b => {
      const ok = this.updateBean(b);
      if (ok) this.drawBean(b);
      return ok;
    });
    while (this.beans.length < 32) {
      this.beans.push(this.makeBean({ x: Math.random() * this.W, y: -15, vy: .4 + Math.random() * .6 }));
    }
    this.animId = requestAnimationFrame(() => this.loop());
  }

  destroy() {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', () => this.resize());
  }
}