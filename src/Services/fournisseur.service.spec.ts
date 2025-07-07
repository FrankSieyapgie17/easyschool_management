import { TestBed } from '@angular/core/testing';

import { StockService } from './fournisseur.service';

describe('FournisseurService', () => {
  let service: StockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
