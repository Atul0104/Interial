import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Minima } from './minima';

describe('Minima', () => {
  let component: Minima;
  let fixture: ComponentFixture<Minima>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Minima]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Minima);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
