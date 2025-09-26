import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailForm2Component } from './email-form2.component';

describe('EmailForm2Component', () => {
  let component: EmailForm2Component;
  let fixture: ComponentFixture<EmailForm2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailForm2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailForm2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
