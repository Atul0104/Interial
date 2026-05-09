import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mini } from './mini';

describe('Mini', () => {
  let component: Mini;
  let fixture: ComponentFixture<Mini>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mini]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mini);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
