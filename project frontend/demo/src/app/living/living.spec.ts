import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Living } from './living';

describe('Living', () => {
  let component: Living;
  let fixture: ComponentFixture<Living>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Living]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Living);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
