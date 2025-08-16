import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoctorsTokenPage } from './doctors-token.page';

describe('DoctorsTokenPage', () => {
  let component: DoctorsTokenPage;
  let fixture: ComponentFixture<DoctorsTokenPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorsTokenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
