import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMushroom } from './add-mushroom';

describe('AddMushroom', () => {
  let component: AddMushroom;
  let fixture: ComponentFixture<AddMushroom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMushroom],
    }).compileComponents();

    fixture = TestBed.createComponent(AddMushroom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
