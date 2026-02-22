import { TestBed } from '@angular/core/testing';

import { BeanPhysicsService } from './bean-physics.service';

describe('BeanPhysicsService', () => {
  let service: BeanPhysicsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeanPhysicsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
