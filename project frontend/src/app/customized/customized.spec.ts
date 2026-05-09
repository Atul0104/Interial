import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Customized } from './customized';

describe('Customized', () => {
  let component: Customized;
  let fixture: ComponentFixture<Customized>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Customized]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Customized);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
