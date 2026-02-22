import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoastExplorerComponent } from './roast-explorer.component';

describe('RoastExplorerComponent', () => {
  let component: RoastExplorerComponent;
  let fixture: ComponentFixture<RoastExplorerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoastExplorerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoastExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
