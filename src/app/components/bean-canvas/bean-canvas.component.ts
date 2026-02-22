import { Component, ElementRef, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { BeanPhysicsService } from '../../services/bean-physics.service';
import { BgParticlesService } from '../../services/bg-particles.service';

@Component({
  selector: 'app-bean-canvas',
  standalone: true,
  template: `
    <canvas #bgCanvas></canvas>
    <canvas #beanCanvas></canvas>
  `,
  styles: [`
    canvas {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
    }
    canvas:last-child { z-index: 1; }
  `]
})
export class BeanCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('bgCanvas') bgRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('beanCanvas') beanRef!: ElementRef<HTMLCanvasElement>;

  constructor(
    private beanSvc: BeanPhysicsService,
    private bgSvc: BgParticlesService
  ) {}

  ngAfterViewInit() {
    this.bgSvc.init(this.bgRef.nativeElement);
    this.beanSvc.init(this.beanRef.nativeElement);
  }

  ngOnDestroy() {
    this.beanSvc.destroy();
    this.bgSvc.destroy();
  }
}