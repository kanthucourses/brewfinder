import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeanCanvasComponent } from './bean-canvas.component';

describe('BeanCanvasComponent', () => {
  let component: BeanCanvasComponent;
  let fixture: ComponentFixture<BeanCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeanCanvasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeanCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
