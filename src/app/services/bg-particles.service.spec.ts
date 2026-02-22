import { TestBed } from '@angular/core/testing';

import { BgParticlesService } from './bg-particles.service';

describe('BgParticlesService', () => {
  let service: BgParticlesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BgParticlesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
