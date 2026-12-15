import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceOffering {
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  icon: string;
}

interface SkillItem {
  name: string;
  category: string;
  level: number;
  icon: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  readonly firstName = 'Saravanan';
  readonly lastName = 'K';
  readonly role = 'Full Stack Developer';
  readonly year = new Date().getFullYear();

  readonly services: ServiceOffering[] = [
    {
      title: 'Angular Web Applications',
      tag: 'Frontend Framework',
      description:
        'Scalable, component-driven single-page applications built with Angular, TypeScript, and clean state management.',
      highlights: ['Modular Architecture', 'Type-Safe TypeScript', 'Fast Routing & Forms'],
      icon: 'ti ti-brand-angular',
    },
    {
      title: 'Responsive UI Development',
      tag: 'HTML, CSS & Bootstrap',
      description:
        'Pixel-accurate, mobile-first interfaces using semantic HTML, modern CSS, and Bootstrap 5 for every screen size.',
      highlights: ['Mobile-First Grid', 'Accessible Markup', 'Smooth Interactions'],
      icon: 'ti ti-brand-bootstrap',
    },
    {
      title: 'Node.js Backend & APIs',
      tag: 'Backend Development',
      description:
        'Reliable server-side logic and RESTful APIs built with Node.js and JavaScript to power modern web apps.',
      highlights: ['RESTful Endpoints', 'Clean Error Handling', 'Performance Focused'],
      icon: 'ti ti-brand-nodejs',
    },
    {
      title: 'SQL Database Design',
      tag: 'Database Management',
      description:
        'Structured relational schemas, optimized queries, and dependable data workflows tailored to your application.',
      highlights: ['Schema Modeling', 'Optimized Queries', 'Data Integrity'],
      icon: 'ti ti-database',
    },
  ];

  // Directly aligned with the skills defined on the Home page
  readonly skills: SkillItem[] = [
    { name: 'HTML & CSS', category: 'Web Development', level: 80, icon: 'ti ti-code' },
    { name: 'Bootstrap', category: 'Frontend Development', level: 90, icon: 'ti ti-brand-bootstrap' },
    { name: 'JavaScript', category: 'Programming Language', level: 90, icon: 'ti ti-brand-javascript' },
    { name: 'TypeScript', category: 'Programming Language', level: 90, icon: 'ti ti-brand-typescript' },
    { name: 'Angular', category: 'Frontend Framework', level: 85, icon: 'ti ti-brand-angular' },
    { name: 'Node.js', category: 'Backend Development', level: 80, icon: 'ti ti-brand-nodejs' },
    { name: 'SQL', category: 'Database Management', level: 85, icon: 'ti ti-database' },
  ];

  readonly processSteps: ProcessStep[] = [
    {
      step: '01',
      title: 'Plan & Scope',
      description: 'Understand goals, user flows, and technical requirements before writing a single line of code.',
    },
    {
      step: '02',
      title: 'Build & Integrate',
      description: 'Develop clean Angular UI components, Node.js APIs, and SQL queries with responsive testing.',
    },
    {
      step: '03',
      title: 'Polish & Deliver',
      description: 'Refine performance, accessibility, and visual details for a smooth, production-ready launch.',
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
