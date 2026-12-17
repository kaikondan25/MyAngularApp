import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'Angular UI' | 'Backend & SQL';
  summary: string;
  highlights: string[];
  stack: string[];
  accentBg: string;
  icon: string;
  year: string;
}

@Component({
  selector: 'app-portfolio',
  imports: [RouterLink],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  readonly firstName = 'Saravanan';
  readonly lastName = 'K';
  readonly role = 'Full Stack Developer';
  readonly year = new Date().getFullYear();

  readonly categories = ['All', 'Full Stack', 'Angular UI', 'Backend & SQL'] as const;
  readonly activeCategory = signal<(typeof this.categories)[number]>('All');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly projects: ProjectItem[] = [
    {
      id: 'analytics-dashboard',
      title: 'Dashboard UI',
      subtitle: 'Analytics & KPI Dashboard',
      category: 'Angular UI',
      summary:
        'A responsive admin and analytics dashboard built with Angular signals, reusable metric cards, and clean data tables.',
      highlights: ['Signal-driven filtering', 'Responsive Bootstrap 5 grid', 'Accessible keyboard navigation'],
      stack: ['Angular', 'TypeScript', 'Bootstrap'],
      accentBg: '#14161d',
      icon: 'ti ti-chart-bar',
      year: '2026',
    },
    {
      id: 'fitness-app',
      title: 'Mobile App Design',
      subtitle: 'Fitness & Health Tracker',
      category: 'Angular UI',
      summary:
        'Mobile-first web interface for daily workout logging, goal progress rings, and personalized activity summaries.',
      highlights: ['Mobile-first layouts', 'Animated progress indicators', 'Modular UI components'],
      stack: ['HTML & CSS', 'Angular', 'Bootstrap'],
      accentBg: '#1b1c22',
      icon: 'ti ti-activity-heartbeat',
      year: '2026',
    },
    {
      id: 'travel-portal',
      title: 'Website Design',
      subtitle: 'Travel Booking Landing Page',
      category: 'Full Stack',
      summary:
        'End-to-end destination showcase with interactive itinerary inquiry forms, dynamic pricing cards, and API submission.',
      highlights: ['Reactive inquiry forms', 'Fast route transitions', 'Clean REST integration'],
      stack: ['Angular', 'Node.js', 'SQL'],
      accentBg: '#0f172a',
      icon: 'ti ti-compass',
      year: '2025',
    },
    {
      id: 'inventory-api',
      title: 'Order & Inventory API',
      subtitle: 'Node.js & SQL Backend Service',
      category: 'Backend & SQL',
      summary:
        'Structured REST API powering product stock tracking, customer orders, and reporting queries with relational integrity.',
      highlights: ['Normalized SQL schema', 'Validated JSON endpoints', 'Indexed reporting queries'],
      stack: ['Node.js', 'JavaScript', 'SQL'],
      accentBg: '#1e1b24',
      icon: 'ti ti-database',
      year: '2025',
    },
    {
      id: 'brand-portfolio',
      title: 'Branding Design',
      subtitle: 'Tech Brand & Portfolio System',
      category: 'Angular UI',
      summary:
        'Cohesive visual identity and multi-page portfolio architecture featuring custom typography, interactive cards, and EmailJS contact.',
      highlights: ['Consistent design tokens', 'Standalone Angular routes', 'EmailJS contact flow'],
      stack: ['Angular', 'TypeScript', 'HTML & CSS'],
      accentBg: '#c9161f',
      icon: 'ti ti-palette',
      year: '2026',
    },
    {
      id: 'crm-workspace',
      title: 'Client CRM Portal',
      subtitle: 'Full Stack Lead Management',
      category: 'Full Stack',
      summary:
        'Lightweight client portal for managing leads, project milestones, and status updates across Angular and SQL.',
      highlights: ['Role-ready API layer', 'Instant client-side search', 'Clean status workflows'],
      stack: ['Angular', 'Node.js', 'SQL'],
      accentBg: '#18181b',
      icon: 'ti ti-layout-kanban',
      year: '2025',
    },
  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    if (category === 'All') {
      return this.projects;
    }
    return this.projects.filter((project) => project.category === category);
  });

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

  setCategory(category: (typeof this.categories)[number]): void {
    this.activeCategory.set(category);
  }

  openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }
}
