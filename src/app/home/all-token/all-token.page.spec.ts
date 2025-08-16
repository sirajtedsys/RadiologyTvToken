import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllTokenPage } from './all-token.page';

describe('AllTokenPage', () => {
  let component: AllTokenPage;
  let fixture: ComponentFixture<AllTokenPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AllTokenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
