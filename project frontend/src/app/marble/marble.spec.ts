import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Marble } from './marble';

describe('Marble', () => {
  let component: Marble;
  let fixture: ComponentFixture<Marble>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Marble]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Marble);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
