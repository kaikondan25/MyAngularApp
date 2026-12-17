import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Blog } from './blog';

describe('Blog', () => {
  let component: Blog;
  let fixture: ComponentFixture<Blog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blog],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Blog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter posts by category and search query', () => {
    component.setCategory('Angular');
    expect(component.filteredPosts().every((post) => post.category === 'Angular')).toBeTrue();

    component.setCategory('All');
    component.searchQuery.set('SQL');
    expect(component.filteredPosts().length).toBe(1);
    expect(component.filteredPosts()[0].id).toBe('sql-schema-tips');
  });
});
