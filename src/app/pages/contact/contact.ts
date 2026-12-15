import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface ContactDetail {
  label: string;
  value: string;
  href?: string;
  icon: string;
}

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly fb = inject(FormBuilder);


  readonly firstName = 'Saravanan';
  readonly lastName = 'K';
  readonly role = 'Full Stack Developer';
  readonly year = new Date().getFullYear();

  readonly submitted = signal(false);
  readonly sentSuccess = signal(false);

  readonly projectTypes = [
    'Full Stack Web App',
    'Angular Frontend',
    'Node.js & SQL Backend',
    'UI/UX & Bootstrap Design',
    'Consultation / Other',
  ];

  readonly contactDetails: ContactDetail[] = [
    {
      label: 'Email Me',
      value: 'hello@saravanan.dev',
      href: 'mailto:hello@saravanan.dev',
      icon: 'ti ti-mail',
    },
    {
      label: 'Call / WhatsApp',
      value: '+91 98765 43210',
      href: 'tel:+919876543210',
      icon: 'ti ti-phone',
    },
    {
      label: 'Location',
      value: 'Chennai, India (Remote Friendly)',
      icon: 'ti ti-map-pin',
    },
    {
      label: 'Response Time',
      value: 'Within 24 Hours',
      icon: 'ti ti-clock',
    },
  ];

  readonly socials: SocialLink[] = [
    { name: 'Behance', icon: 'ti ti-brand-behance', url: '#' },
    { name: 'Dribbble', icon: 'ti ti-brand-dribbble', url: '#' },
    { name: 'LinkedIn', icon: 'ti ti-brand-linkedin', url: '#' },
    { name: 'X', icon: 'ti ti-brand-x', url: '#' },
  ];

  readonly navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Services', path: '/services' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    projectType: ['Full Stack Web App', [Validators.required]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  selectProjectType(type: string): void {
    this.contactForm.controls.projectType.setValue(type);
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.sentSuccess.set(true);
    this.contactForm.reset({
      name: '',
      email: '',
      projectType: 'Full Stack Web App',
      subject: '',
      message: '',
    });
    this.submitted.set(false);
  }

  resetSuccess(): void {
    this.sentSuccess.set(false);
  }

  hasError(controlName: keyof typeof this.contactForm.controls, error: string): boolean {
    const control = this.contactForm.controls[controlName];
    return (control.touched || this.submitted()) && control.hasError(error);
  }
}
