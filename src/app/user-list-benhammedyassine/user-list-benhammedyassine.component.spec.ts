import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListBenhammedYassineComponent } from './user-list-benhammedyassine.component';

describe('UserListBenhammedYassineComponent', () => {
  let component: UserListBenhammedYassineComponent;
  let fixture: ComponentFixture<UserListBenhammedYassineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListBenhammedYassineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListBenhammedYassineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
