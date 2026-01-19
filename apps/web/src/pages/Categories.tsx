import React from 'react';

import { CategoryCard } from '../components/Features';
import { Alert, Skeleton } from '../components/UI';
import { useFetch } from '../hooks/useFetch';
import { fetchCategories } from '../services/categoryService';

const Categories: React.FC = () => {
  const { data: categories, loading, error } = useFetch(fetchCategories);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="error" title="Error">
          Failed to load categories. Please try again later.
        </Alert>
      </div>
    );
  }

  return (
    <div className="bg-surface-primary min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-text-primary sm:text-5xl mb-4">
            Explore Categories
          </h1>
          <p className="text-xl text-text-tertiary max-w-2xl mx-auto">
            Discover thousands of courses across diverse topics. Find the
            perfect path for your learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="h-64">
                  <Skeleton className="h-full w-full rounded-2xl" />
                </div>
              ))
            : categories?.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
        </div>

        {!loading && categories?.length === 0 && (
          <div className="text-center py-20 bg-surface-secondary rounded-3xl border-2 border-dashed border-border-primary">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              No categories found
            </h3>
            <p className="text-text-tertiary">
              We couldn&apos;t find any categories at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
