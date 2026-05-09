import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kidsroom } from './kidsroom';

describe('Kidsroom', () => {
  let component: Kidsroom;
  let fixture: ComponentFixture<Kidsroom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kidsroom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kidsroom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
