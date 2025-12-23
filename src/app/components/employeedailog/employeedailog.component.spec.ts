import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeedailogComponent } from './employeedailog.component';

describe('EmployeedailogComponent', () => {
  let component: EmployeedailogComponent;
  let fixture: ComponentFixture<EmployeedailogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeedailogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeedailogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
