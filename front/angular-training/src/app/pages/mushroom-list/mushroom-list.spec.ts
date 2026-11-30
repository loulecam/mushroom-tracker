import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MushroomList } from './mushroom-list';

describe('MushroomList', () => {
  let component: MushroomList;
  let fixture: ComponentFixture<MushroomList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MushroomList],
    }).compileComponents();

    fixture = TestBed.createComponent(MushroomList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
