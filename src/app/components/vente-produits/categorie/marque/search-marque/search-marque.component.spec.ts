import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchMarqueComponent } from './search-marque.component';

describe('SearchMarqueComponent', () => {
  let component: SearchMarqueComponent;
  let fixture: ComponentFixture<SearchMarqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchMarqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SearchMarqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
