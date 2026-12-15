import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface StatItem {
  value: string;
  label: string;
}

interface Pillar {
  title: string;
  description: string;
  icon: string;
}

interface JourneyItem {
  period: string;
  role: string;
  summary: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly firstName = 'Saravanan';
  readonly lastName = 'K';
  readonly role = 'Full Stack Developer';
  readonly year = new Date().getFullYear();

  readonly summary =
    "I'm a passionate Full Stack Developer with 3+ years of experience building modern, responsive, and user-friendly web applications. I enjoy turning complex ideas into clean, reliable, and scalable digital products.";

  readonly stats: StatItem[] = [
    { value: '3+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '30+', label: 'Happy Clients' },
  ];

  readonly coreStack = ['Angular', 'Node.js', 'SQL', 'JavaScript', 'Bootstrap', 'HTML & CSS'];

  readonly pillars: Pillar[] = [
    {
      title: 'Frontend Engineering',
      description: 'Building fast, accessible, and responsive interfaces with Angular, TypeScript, and Bootstrap.',
      icon: 'ti ti-device-laptop',
    },
    {
      title: 'Backend & Databases',
      description: 'Designing clean APIs and reliable SQL data models powered by Node.js for smooth performance.',
      icon: 'ti ti-database',
    },
    {
      title: 'UI-Focused Craft',
      description: 'Combining clean code with thoughtful visual hierarchy so every product feels effortless to use.',
      icon: 'ti ti-sparkles',
    },
  ];

  readonly journey: JourneyItem[] = [
    {
      period: 'Present',
      role: 'Full Stack Developer',
      summary: 'Delivering end-to-end web applications from UI architecture to Node.js APIs and SQL databases.',
    },
    {
      period: 'Frontend Focus',
      role: 'Angular & UI Developer',
      summary: 'Crafted modular components, dashboards, and mobile-first layouts with Bootstrap and modern CSS.',
    },
    {
      period: 'Foundation',
      role: 'Web Design & Development',
      summary: 'Started with core HTML, CSS, and JavaScript—building a strong eye for layout, speed, and usability.',
    },
  ];

  readonly socials = [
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
}
