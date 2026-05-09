import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Curtains } from './curtains';

describe('Curtains', () => {
  let component: Curtains;
  let fixture: ComponentFixture<Curtains>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Curtains]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Curtains);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
