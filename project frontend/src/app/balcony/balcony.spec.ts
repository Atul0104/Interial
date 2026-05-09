import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Balcony } from './balcony';

describe('Balcony', () => {
  let component: Balcony;
  let fixture: ComponentFixture<Balcony>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Balcony]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Balcony);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
