import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneMarqueComponent } from './ligne-marque.component';

describe('LigneMarqueComponent', () => {
  let component: LigneMarqueComponent;
  let fixture: ComponentFixture<LigneMarqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigneMarqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LigneMarqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
