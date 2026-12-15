import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Contact } from './contact';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should mark invalid form as submitted without succeeding', () => {
    component.onSubmit();
    expect(component.submitted()).toBeTrue();
    expect(component.sentSuccess()).toBeFalse();
  });

  it('should submit successfully when form is valid', () => {
    component.contactForm.setValue({
      name: 'Arun Kumar',
      email: 'arun@example.com',
      projectType: 'Angular Frontend',
      subject: 'Portfolio Website',
      message: 'Looking to build an Angular portfolio website.',
    });

    component.onSubmit();
    expect(component.sentSuccess()).toBeTrue();
  });
});
