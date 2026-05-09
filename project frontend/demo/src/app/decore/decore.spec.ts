import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Decore } from './decore';

describe('Decore', () => {
  let component: Decore;
  let fixture: ComponentFixture<Decore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Decore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Decore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
