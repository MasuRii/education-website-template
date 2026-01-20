import React, { useMemo,useState } from 'react';

import type { Category, Course, Instructor } from '../types';
import { Avatar } from './ui/Avatar';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card, CardContent, CardFooter } from './ui/Card';
import { Input } from './ui/Input';

interface CourseExplorerProps {
  initialCourses: Course[];
  categories: Category[];
  instructors: Instructor[];
  initialCategory?: string;
}

export const CourseExplorer: React.FC<CourseExplorerProps> = ({ 
  initialCourses, 
  categories, 
  instructors,
  initialCategory = 'all'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filteredCourses = useMemo(() => {
    return initialCourses
      .filter((course) => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             course.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || course.categoryId === selectedCategory;
        const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
        
        return matchesSearch && matchesCategory && matchesLevel;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [initialCourses, searchQuery, selectedCategory, selectedLevel, sortBy]);

  const getInstructor = (id: string) => instructors.find(i => i.id === id);
  const getCategory = (id: string) => categories.find(c => c.id === id);

  return (
    <div className="space-y-8">
      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-6 bg-surface-primary p-6 rounded-2xl border border-border-subtle shadow-sm">
        <div className="flex-grow">
          <label className="text-sm font-medium text-text-secondary mb-2 block">Search Courses</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <Input 
              placeholder="Search by title or description..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:w-1/2">
          <div>
            <label className="text-sm font-medium text-text-secondary mb-2 block">Category</label>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border-primary bg-surface-primary text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary mb-2 block">Level</label>
            <select 
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border-primary bg-surface-primary text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary mb-2 block">Sort By</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border-primary bg-surface-primary text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="newest">Newest First</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-text-secondary">
          Showing <span className="font-bold text-text-primary">{filteredCourses.length}</span> courses
        </p>
        {(searchQuery || selectedCategory !== 'all' || selectedLevel !== 'all') && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedLevel('all');
            }}
            className="text-brand-primary"
          >
            Clear All Filters
          </Button>
        )}
      </div>

      {/* Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => {
            const instructor = getInstructor(course.instructorId);
            const category = getCategory(course.categoryId);
            return (
              <Card key={course.id} variant="default" hover className="group h-full flex flex-col">
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <Badge variant="secondary" className="absolute top-4 left-4 bg-surface-primary/90 backdrop-blur-md">
                    {category?.name || 'Uncategorized'}
                  </Badge>
                  <div className="absolute top-4 right-4">
                    <Badge variant={course.level === 'beginner' ? 'primary' : course.level === 'intermediate' ? 'secondary' : 'outline'} className="capitalize">
                      {course.level}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5 flex-grow">
                  <div className="flex items-center gap-1 mb-2 text-brand-secondary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="lucide lucide-star"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    <span className="text-sm font-bold">{course.rating.toFixed(1)}</span>
                    <span className="text-xs text-text-tertiary">({course.reviewCount})</span>
                  </div>
                  <h3 className="font-bold text-text-primary mb-3 line-clamp-2 group-hover:text-brand-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-2 mt-auto pt-4 border-t border-border-subtle">
                    <Avatar src={instructor?.avatar} alt={instructor?.name} size="sm" />
                    <span className="text-xs text-text-secondary">{instructor?.name}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-5 pb-5 pt-0 flex justify-between items-center">
                  <span className="text-lg font-bold text-text-primary">
                    ${course.price}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-0 h-auto text-brand-primary hover:bg-transparent"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('demo-trigger'));
                    }}
                  >
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-secondary/30 rounded-3xl border-2 border-dashed border-border-subtle">
          <div className="w-16 h-16 bg-surface-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-tertiary"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <h3 className="text-xl font-bold text-text-primary mb-2">No courses found</h3>
          <p className="text-text-secondary">Try adjusting your search or filters to find what you&apos;re looking for.</p>
          <Button 
            variant="outline" 
            className="mt-6"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedLevel('all');
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
};
