import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MushroomCard } from './mushroom-card';

describe('MushroomCard', () => {
  let component: MushroomCard;
  let fixture: ComponentFixture<MushroomCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MushroomCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MushroomCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
