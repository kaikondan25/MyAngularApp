import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface BlogPost {
  id: string;
  title: string;
  category: 'Angular' | 'TypeScript' | 'Backend' | 'UI & CSS';
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  icon: string;
  accentBg: string;
  featured?: boolean;
}

@Component({
  selector: 'app-blog',
  imports: [RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  readonly firstName = 'Saravanan';
  readonly lastName = 'K';
  readonly role = 'Full Stack Developer';
  readonly year = new Date().getFullYear();

  readonly categories = ['All', 'Angular', 'TypeScript', 'Backend', 'UI & CSS'] as const;
  readonly activeCategory = signal<(typeof this.categories)[number]>('All');
  readonly searchQuery = signal('');
  readonly selectedPost = signal<BlogPost | null>(null);

  readonly posts: BlogPost[] = [
    {
      id: 'angular-signals-guide',
      title: 'Why Angular Signals Make Component State Cleaner',
      category: 'Angular',
      date: 'Dec 2026',
      readTime: '4 min read',
      excerpt:
        'How signal(), computed(), and simple reactive updates replace boilerplate subscriptions in modern standalone Angular components.',
      content: [
        'Signals give Angular components a clear, synchronous way to track UI state such as loading flags, active filter pills, and modal visibility.',
        'Instead of manually coordinating multiple flags or RxJS subjects for local UI state, computed() derives filtered lists automatically whenever a filter or search query changes.',
        'Combined with @if and @for control flow in templates, your component code stays small, predictable, and easy to test.',
      ],
      icon: 'ti ti-brand-angular',
      accentBg: '#14161d',
      featured: true,
    },
    {
      id: 'non-nullable-reactive-forms',
      title: 'Safer Forms with TypeScript & nonNullable FormBuilder',
      category: 'TypeScript',
      date: 'Dec 2026',
      readTime: '3 min read',
      excerpt:
        'Avoid unexpected null values after reset() by configuring strict nonNullable reactive form groups in Angular.',
      content: [
        'Standard FormBuilder groups allow controls to revert to null when reset() is called, which forces extra null checks across submit handlers.',
        'Using fb.nonNullable.group(...) ensures every field resets cleanly to its initial typed string value and keeps TypeScript inference accurate.',
        'Pair this with markAllAsTouched() on invalid submit attempts so users immediately see clear validation feedback.',
      ],
      icon: 'ti ti-brand-typescript',
      accentBg: '#0f172a',
    },
    {
      id: 'bootstrap-custom-design-system',
      title: 'Blending Bootstrap 5 Utilities with Custom Brand Tokens',
      category: 'UI & CSS',
      date: 'Nov 2026',
      readTime: '4 min read',
      excerpt:
        'Use Bootstrap grids and spacing utilities for speed while keeping your own CSS variables, typography, and card shadows consistent.',
      content: [
        'Bootstrap 5 gives reliable responsive grids and spacing helpers out of the box without writing repetitive media queries.',
        'By scoping custom CSS variables like --red and --ink alongside clean card border radii and clamp() typography, every page keeps a distinct brand feel.',
        'Always check prefers-reduced-motion media queries so hover transforms and progress animations stay comfortable for all visitors.',
      ],
      icon: 'ti ti-brand-bootstrap',
      accentBg: '#c9161f',
    },
    {
      id: 'nodejs-clean-error-handling',
      title: 'Structuring Clean Error Responses in Node.js APIs',
      category: 'Backend',
      date: 'Nov 2026',
      readTime: '5 min read',
      excerpt:
        'Design predictable JSON error shapes and status codes so your Angular frontend can display helpful messages to users.',
      content: [
        'Frontend forms rely on consistent HTTP status codes and readable error payloads when validation or network calls fail.',
        'Centralizing error formatting in Node.js prevents leaking raw stack traces while still giving the client actionable feedback.',
        'Always test both success and failure states in the UI—including loading indicators and disabled submit buttons during async requests.',
      ],
      icon: 'ti ti-brand-nodejs',
      accentBg: '#1b1c22',
    },
    {
      id: 'sql-schema-tips',
      title: 'Practical SQL Indexing & Schema Tips for Web Apps',
      category: 'Backend',
      date: 'Oct 2026',
      readTime: '4 min read',
      excerpt:
        'Keep relational queries fast as your app grows with thoughtful foreign keys, normalized tables, and targeted indexes.',
      content: [
        'Clean SQL schemas start with clear primary keys, consistent naming, and normalized relationships between core entities.',
        'Adding indexes on frequently filtered columns—like user emails, status flags, or timestamps—keeps dashboard queries responsive.',
        'Measuring slow queries early saves major refactoring time once production traffic grows.',
      ],
      icon: 'ti ti-database',
      accentBg: '#1e1b24',
    },
    {
      id: 'angular-spa-deployment',
      title: 'Checklist Before Deploying Your Angular App to Production',
      category: 'Angular',
      date: 'Oct 2026',
      readTime: '3 min read',
      excerpt:
        'From component CSS budgets and SPA route rewrites to external API allowlists—things to verify before sharing your live link.',
      content: [
        'Run ng build locally in production mode to catch CSS budget warnings or bundle issues before pushing to Git.',
        'Configure SPA fallback rewrites on your hosting platform so refreshing deep routes like /contact or /portfolio always resolves to index.html.',
        'Finally, test live third-party integrations like EmailJS from the deployed HTTPS domain with browser DevTools open.',
      ],
      icon: 'ti ti-rocket',
      accentBg: '#18181b',
    },
  ];

  readonly filteredPosts = computed(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.posts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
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

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  openPost(post: BlogPost): void {
    this.selectedPost.set(post);
  }

  closePost(): void {
    this.selectedPost.set(null);
  }
}
