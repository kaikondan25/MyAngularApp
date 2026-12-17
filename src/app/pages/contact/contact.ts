import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import emailjs from '@emailjs/browser';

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
  imports: [ReactiveFormsModule, RouterLink,],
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

  readonly isSending = signal(false);
  readonly sendError = signal('');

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





  async onSubmit(): Promise<void> {
    this.submitted.set(true);
    this.sendError.set('');

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending.set(true);

    try {
      const formData = this.contactForm.getRawValue();

      const templateParams = {
        name: formData.name,
        email: formData.email,
        project_type: formData.projectType,
        subject: formData.subject,
        message: formData.message,
      };

      console.log('Sending email with:', templateParams);

      const response = await emailjs.send(
        'service_g60axlj',
        'template_z5xgh4c',
        templateParams,
        {
          publicKey: 'Xnaq_Jhmn-qvU66ck',
        }
      );

      console.log('EmailJS Response:', response.status);
      console.log('EmailJS Message:', response.text);

      if (response.status === 200) {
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

    } catch (error: any) {
      console.error('EMAILJS ERROR:', error);
      console.error('Error Status:', error.status);
      console.error('Error Message:', error.text);

      this.sendError.set(
        error.text || 'Unable to send your message. Please try again.'
      );

    } finally {
      this.isSending.set(false);
    }
  }



  resetSuccess(): void {
    this.sentSuccess.set(false);
  }

  hasError(controlName: keyof typeof this.contactForm.controls, error: string): boolean {
    const control = this.contactForm.controls[controlName];
    return (control.touched || this.submitted()) && control.hasError(error);
  }
}
