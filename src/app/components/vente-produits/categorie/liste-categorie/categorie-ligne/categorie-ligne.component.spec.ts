import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieLigneComponent } from './categorie-ligne.component';

describe('CategorieLigneComponent', () => {
  let component: CategorieLigneComponent;
  let fixture: ComponentFixture<CategorieLigneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategorieLigneComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CategorieLigneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
