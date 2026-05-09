import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Boho } from './boho';

describe('Boho', () => {
  let component: Boho;
  let fixture: ComponentFixture<Boho>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boho]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Boho);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
