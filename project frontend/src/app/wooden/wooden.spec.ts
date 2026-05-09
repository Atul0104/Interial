import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wooden } from './wooden';

describe('Wooden', () => {
  let component: Wooden;
  let fixture: ComponentFixture<Wooden>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wooden]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Wooden);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
