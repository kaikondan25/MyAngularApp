import { Component } from '@angular/core';

interface Social {
  name: string;
  icon: string; // Bootstrap Icons class
  url: string;
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  firstName = 'Saravanan';
  lastName = 'K';
  role = 'Full Stack Developer';

  bio =
    "I'm a passionate Full Stack Developer skilled in building modern, responsive, and user-friendly web applications with clean code and efficient solutions.";

  tagline = ['Designing', 'Better', 'Experiences'];

  socials = [
    { name: 'Behance', icon: 'ti ti-brand-behance', url: '#' },
    { name: 'Dribbble', icon: 'ti ti-brand-dribbble', url: '#' },
    { name: 'LinkedIn', icon: 'ti ti-brand-linkedin', url: '#' },
    { name: 'X', icon: 'ti ti-brand-x', url: '#' },
  ];



  skills = [
    { name: 'HTML & CSS', category: 'Web Development', level: 80, icon: 'ti ti-code' },
    { name: 'Bootstrap', category: 'Frontend Development', level: 90, icon: 'ti ti-brand-bootstrap' },
    { name: 'JavaScript', category: 'Programming Language', level: 90, icon: 'ti ti-brand-javascript' },
    { name: 'TypeScript', category: 'Programming Language', level: 90, icon: 'ti ti-brand-typescript' },
    { name: 'Angular', category: 'Frontend Framework', level: 85, icon: 'ti ti-brand-angular' },
    { name: 'Node.js', category: 'Backend Development', level: 80, icon: 'ti ti-brand-nodejs' },
    { name: 'SQL', category: 'Database Management', level: 85, icon: 'ti ti-database' }
  ];

  aboutBio =
    "I'm a passionate UI/UX designer with 3+ years of experience in creating modern and user-friendly digital experiences. I love turning complex problems into simple, elegant designs. My goal is to craft meaningful experiences that connect users with brands and help businesses grow.";

  aboutStats = [
    { value: '3+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '30+', label: 'Happy Clients' },
  ];

  projects = [
    { title: 'Mobile App Design', subtitle: 'Fitness & Health App', image: 'projects/project-1.jpg', bg: '#1b1c22', link: '#' },
    { title: 'Website Design', subtitle: 'Travel Landing Page', image: 'projects/project-2.jpg', bg: '#dfe6ee', link: '#' },
    { title: 'Dashboard UI', subtitle: 'Analytics Dashboard', image: 'projects/project-3.jpg', bg: '#14161d', link: '#' },
    { title: 'Branding Design', subtitle: 'Tech Brand Identity', image: 'projects/project-4.jpg', bg: '#c9161f', link: '#' },
  ];

  year = new Date().getFullYear();

  navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Portfolio', id: 'work' },
    { label: 'Services', id: 'skills' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}