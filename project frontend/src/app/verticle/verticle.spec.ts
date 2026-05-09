import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Verticle } from './verticle';

describe('Verticle', () => {
  let component: Verticle;
  let fixture: ComponentFixture<Verticle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Verticle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Verticle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
