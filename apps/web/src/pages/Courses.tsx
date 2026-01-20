import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { CourseCard, FilterBar, SearchBar } from '../components/Features';
import { FilterState as FilterBarState } from '../components/Features/FilterBar';
import {
  Button,
  CourseCardSkeleton,
  EmptyState,
  ErrorAlert,
  Pagination,
  SearchIllustration,
} from '../components/UI';
import { usePagination } from '../hooks';
import { fetchCategories } from '../services/categoryService';
import { useCourseStore } from '../store';
import { Category, CourseLevel } from '../types';

const ITEMS_PER_PAGE = 9;

const Courses: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryIdParam = searchParams.get('categoryId');
  const [categories, setCategories] = useState<Category[]>([]);
  const {
    courses,
    isLoading,
    initialized,
    loadCourses,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    error,
  } = useCourseStore();

  const [currentSort, setCurrentSort] = useState('popular');

  useEffect(() => {
    let isMounted = true;
    loadCourses();

    const getCategories = async () => {
      try {
        const data = await fetchCategories();
        if (isMounted) {
          setCategories(data);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to fetch categories:', err);
        }
      }
    };
    getCategories();

    return () => {
      isMounted = false;
    };
  }, [loadCourses]);

  // Sync categoryId from URL to store
  useEffect(() => {
    if (categoryIdParam && categoryIdParam !== filters.categoryId) {
      setFilters({ categoryId: categoryIdParam });
    }
  }, [categoryIdParam, filters.categoryId, setFilters]);

  // Sync store categoryId back to URL
  useEffect(() => {
    if (filters.categoryId) {
      if (searchParams.get('categoryId') !== filters.categoryId) {
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev);
            next.set('categoryId', filters.categoryId!);
            return next;
          },
          { replace: true }
        );
      }
    } else if (searchParams.has('categoryId')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('categoryId');
          return next;
        },
        { replace: true }
      );
    }
  }, [filters.categoryId, searchParams, setSearchParams]);

  const activeFilters: FilterBarState = useMemo(
    () => ({
      categories: filters.categoryId ? [filters.categoryId] : [],
      levels: filters.level ? [filters.level] : [],
      prices: filters.priceTypes,
      ratings: filters.rating,
    }),
    [filters]
  );

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.categoryId) {
      result = result.filter((c) => c.categoryId === filters.categoryId);
    }

    // Level filter
    if (filters.level) {
      result = result.filter((c) => c.level === filters.level);
    }

    // Price type filter
    if (filters.priceTypes && filters.priceTypes.length > 0) {
      result = result.filter((c) => {
        if (filters.priceTypes.includes('free') && c.price === 0) return true;
        if (filters.priceTypes.includes('paid') && c.price > 0) return true;
        return false;
      });
    }

    // Rating filter
    if (filters.rating) {
      result = result.filter((c) => c.rating >= (filters.rating || 0));
    }

    // Sort
    switch (currentSort) {
      case 'popular':
        result.sort((a, b) => b.enrollmentCount - a.enrollmentCount);
        break;
      case 'newest':
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [courses, searchQuery, filters, currentSort]);

  const { currentPage, totalPages, setPage, startIndex, endIndex } =
    usePagination({
      totalItems: filteredCourses.length,
      itemsPerPage: ITEMS_PER_PAGE,
    });

  const paginatedCourses = useMemo(() => {
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, startIndex, endIndex]);

  const handleFilterChange = useCallback((newFilters: FilterBarState) => {
    setFilters({
      categoryId: newFilters.categories[0] || null,
      level: (newFilters.levels[0] as CourseLevel) || null,
      rating: newFilters.ratings,
      priceTypes: newFilters.prices,
    });
    setPage(1); // Reset to first page on filter change
  }, [setFilters, setPage]);

  const handleClearFilters = useCallback(() => {
    setFilters({
      categoryId: null,
      level: null,
      rating: null,
      priceRange: null,
      priceTypes: [],
    });
    setSearchQuery('');
    setPage(1);

    // Explicitly clear URL params to prevent race conditions with sync effects
    if (searchParams.has('categoryId')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('categoryId');
          return next;
        },
        { replace: true }
      );
    }
  }, [setFilters, setSearchQuery, setPage, searchParams, setSearchParams]);

  const handleSortChange = useCallback((sort: string) => {
    setCurrentSort(sort);
    setPage(1);
  }, [setPage]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, [setSearchQuery, setPage]);

  return (
    <div className="bg-surface-secondary min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-text-primary mb-2">
            Explore Courses
          </h1>
          <p className="text-text-secondary">
            Discover your next favorite course from our extensive library.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Filters */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="sticky top-24">
              <SearchBar
                value={searchQuery}
                onSearch={handleSearchChange}
                className="mb-6"
                placeholder="Search by title or description..."
              />
              <FilterBar
                categories={categories}
                activeFilters={activeFilters}
                currentSort={currentSort}
                onFilterChange={handleFilterChange}
                onSortChange={handleSortChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </div>

          {/* Course Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-text-tertiary">
                Showing{' '}
                <span className="font-bold text-text-primary">
                  {startIndex + 1}-{endIndex}
                </span>{' '}
                of{' '}
                <span className="font-bold text-text-primary">
                  {filteredCourses.length}
                </span>{' '}
                courses
              </p>
            </div>

            <AnimatePresence mode="wait">
              {error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mb-8"
                >
                  <ErrorAlert
                    message={error}
                    onRetry={loadCourses}
                    title="Failed to load courses"
                  />
                </motion.div>
              ) : (isLoading || !initialized) ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {Array.from({ length: 6 }).map((_, i) => (
                    <CourseCardSkeleton key={i} />
                  ))}
                </motion.div>
              ) : filteredCourses.length > 0 ? (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12"
                    >
                      {paginatedCourses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    className="mt-8"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <EmptyState
                    illustration={<SearchIllustration />}
                    title="No courses found"
                    headingLevel="h2"
                    description="We couldn't find any courses matching your current filters. Try adjusting your search or filters to find what you're looking for."
                    action={
                      <Button onClick={handleClearFilters} variant="outline">
                        Clear all filters
                      </Button>
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
