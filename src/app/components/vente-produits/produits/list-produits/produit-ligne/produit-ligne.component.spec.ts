import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitLigneComponent } from './produit-ligne.component';

describe('ProduitLigneComponent', () => {
  let component: ProduitLigneComponent;
  let fixture: ComponentFixture<ProduitLigneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitLigneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProduitLigneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
