/* eslint-disable react/prop-types */
import { AnimatePresence, motion, Variants } from 'framer-motion';
import { ChevronDown, Filter, X } from 'lucide-react';
import React, { useState } from 'react';

import { slideUp } from '../../theme/animations';
import { cn } from '../../utils/cn';
import {
  Badge,
  Button,
  Dropdown,
  DropdownCheckboxItem,
  DropdownItem,
} from '../UI';

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
  onSortChange: (sort: string) => void;
  onClearFilters: () => void;
  activeFilters: FilterState;
  currentSort: string;
  categories: Array<{ id: string; name: string }>;
  className?: string;
}

export interface FilterState {
  categories: string[];
  levels: string[];
  prices: string[];
  ratings: number | null;
}

const LEVELS = [
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced', value: 'advanced' },
];

const PRICES = [
  { label: 'Free', value: 'free' },
  { label: 'Paid', value: 'paid' },
];

const SORTS = [
  { label: 'Most Popular', value: 'popular' },
  { label: 'Newest', value: 'newest' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
];

const FilterBar: React.FC<FilterBarProps> = React.memo(
  function FilterBar({
    onFilterChange,
    onSortChange,
    onClearFilters,
    activeFilters,
    currentSort,
    categories,
    className,
  }) {
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    const toggleCategory = (id: string) => {
      const newCategories = activeFilters.categories.includes(id)
        ? activeFilters.categories.filter((c) => c !== id)
        : [...activeFilters.categories, id];
      onFilterChange({ ...activeFilters, categories: newCategories });
    };

    const toggleLevel = (value: string) => {
      const newLevels = activeFilters.levels.includes(value)
        ? activeFilters.levels.filter((l) => l !== value)
        : [...activeFilters.levels, value];
      onFilterChange({ ...activeFilters, levels: newLevels });
    };

    const togglePrice = (value: string) => {
      const newPrices = activeFilters.prices.includes(value)
        ? activeFilters.prices.filter((p) => p !== value)
        : [...activeFilters.prices, value];
      onFilterChange({ ...activeFilters, prices: newPrices });
    };

    const setRating = (rating: number | null) => {
      onFilterChange({
        ...activeFilters,
        ratings: activeFilters.ratings === rating ? null : rating,
      });
    };

    const activeFilterCount =
      activeFilters.categories.length +
      activeFilters.levels.length +
      activeFilters.prices.length +
      (activeFilters.ratings ? 1 : 0);

    return (
      <motion.div
        variants={slideUp as Variants}
        initial="hidden"
        animate="visible"
        className={cn('space-y-4', className)}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-primary pb-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-4">
              <Dropdown
                trigger={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Category
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                }
              >
                <div className="max-h-60 overflow-y-auto">
                  {categories.map((category) => (
                    <DropdownCheckboxItem
                      key={category.id}
                      checked={activeFilters.categories.includes(category.id)}
                      onCheckedChange={() => toggleCategory(category.id)}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {category.name}
                    </DropdownCheckboxItem>
                  ))}
                </div>
              </Dropdown>

              <Dropdown
                trigger={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Level
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                }
              >
                {LEVELS.map((level) => (
                  <DropdownCheckboxItem
                    key={level.value}
                    checked={activeFilters.levels.includes(level.value)}
                    onCheckedChange={() => toggleLevel(level.value)}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {level.label}
                  </DropdownCheckboxItem>
                ))}
              </Dropdown>

              <Dropdown
                trigger={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Price
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                }
              >
                {PRICES.map((price) => (
                  <DropdownCheckboxItem
                    key={price.value}
                    checked={activeFilters.prices.includes(price.value)}
                    onCheckedChange={() => togglePrice(price.value)}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {price.label}
                  </DropdownCheckboxItem>
                ))}
              </Dropdown>

              <Dropdown
                trigger={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Ratings
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                }
              >
                {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                  <DropdownCheckboxItem
                    key={rating}
                    checked={activeFilters.ratings === rating}
                    onCheckedChange={() => setRating(rating)}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {rating}+ Stars
                  </DropdownCheckboxItem>
                ))}
              </Dropdown>

              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClearFilters}
                  className="text-text-tertiary hover:text-error-dark transition-colors"
                >
                  Clear all
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-text-tertiary hidden sm:inline">
              Sort by:
            </span>
            <Dropdown
              align="right"
              trigger={
                <Button
                  variant="ghost"
                  size="sm"
                  className="font-medium text-text-secondary hover:text-brand-primary transition-colors"
                >
                  {SORTS.find((s) => s.value === currentSort)?.label || 'Sort'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            >
              {SORTS.map((sort) => (
                <DropdownItem
                  key={sort.value}
                  onClick={() => onSortChange(sort.value)}
                  className={cn(
                    currentSort === sort.value &&
                      'bg-brand-primary/5 text-brand-primary font-medium'
                  )}
                >
                  {sort.label}
                </DropdownItem>
              ))}
            </Dropdown>
          </div>
        </div>

        {/* Mobile Filters Content */}
        <AnimatePresence>
          {isMobileFiltersOpen && (
            <motion.div
              key="mobile-filters-content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden"
            >
              <div className="p-4 bg-surface-secondary rounded-xl border border-border-primary space-y-6 mb-4 shadow-inner">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-text-primary">Filters</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileFiltersOpen(false)}
                    aria-label="Close filters"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider text-[10px]">
                    Categories
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Badge
                        key={category.id}
                        variant={
                          activeFilters.categories.includes(category.id)
                            ? 'primary'
                            : 'outline'
                        }
                        className="cursor-pointer select-none active:scale-95 transition-transform"
                        onClick={() => toggleCategory(category.id)}
                      >
                        {category.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider text-[10px]">
                    Level
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {LEVELS.map((level) => (
                      <Badge
                        key={level.value}
                        variant={
                          activeFilters.levels.includes(level.value)
                            ? 'primary'
                            : 'outline'
                        }
                        className="cursor-pointer select-none active:scale-95 transition-transform"
                        onClick={() => toggleLevel(level.value)}
                      >
                        {level.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider text-[10px]">
                    Price
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {PRICES.map((price) => (
                      <Badge
                        key={price.value}
                        variant={
                          activeFilters.prices.includes(price.value)
                            ? 'primary'
                            : 'outline'
                        }
                        className="cursor-pointer select-none active:scale-95 transition-transform"
                        onClick={() => togglePrice(price.value)}
                      >
                        {price.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border-primary flex gap-4">
                  <Button
                    className="flex-1 shadow-sm"
                    onClick={() => setIsMobileFiltersOpen(false)}
                  >
                    Apply Filters
                  </Button>
                  {activeFilterCount > 0 && (
                    <Button variant="outline" onClick={onClearFilters}>
                      Reset
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filters Summary (Desktop) */}
        <div className="hidden lg:block min-h-[32px]">
          <AnimatePresence mode="popLayout">
            {activeFilterCount > 0 && (
              <motion.div
                key="active-filters-summary"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-wrap gap-2"
              >
                {activeFilters.categories.map((id) => (
                  <motion.div
                    key={`cat-${id}`}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <Badge
                      variant="secondary"
                      className="pl-2.5 pr-1 gap-1.5 shadow-sm border border-brand-secondary/10"
                    >
                      {categories.find((c) => c.id === id)?.name}
                      <button
                        onClick={() => toggleCategory(id)}
                        className="hover:bg-brand-secondary/20 rounded-full p-0.5 transition-colors"
                        aria-label={`Remove category filter: ${categories.find((c) => c.id === id)?.name}`}
                      >
                        <X className="h-3 w-3 cursor-pointer" />
                      </button>
                    </Badge>
                  </motion.div>
                ))}
                {activeFilters.levels.map((level) => (
                  <motion.div
                    key={`lvl-${level}`}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <Badge
                      variant="secondary"
                      className="pl-2.5 pr-1 gap-1.5 shadow-sm border border-brand-secondary/10"
                    >
                      {LEVELS.find((l) => l.value === level)?.label}
                      <button
                        onClick={() => toggleLevel(level)}
                        className="hover:bg-brand-secondary/20 rounded-full p-0.5 transition-colors"
                        aria-label={`Remove level filter: ${LEVELS.find((l) => l.value === level)?.label}`}
                      >
                        <X className="h-3 w-3 cursor-pointer" />
                      </button>
                    </Badge>
                  </motion.div>
                ))}
                {activeFilters.prices.map((price) => (
                  <motion.div
                    key={`prc-${price}`}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <Badge
                      variant="secondary"
                      className="pl-2.5 pr-1 gap-1.5 shadow-sm border border-brand-secondary/10"
                    >
                      {PRICES.find((p) => p.value === price)?.label}
                      <button
                        onClick={() => togglePrice(price)}
                        className="hover:bg-brand-secondary/20 rounded-full p-0.5 transition-colors"
                        aria-label={`Remove price filter: ${PRICES.find((p) => p.value === price)?.label}`}
                      >
                        <X className="h-3 w-3 cursor-pointer" />
                      </button>
                    </Badge>
                  </motion.div>
                ))}
                {activeFilters.ratings && (
                  <motion.div
                    key={`rat-${activeFilters.ratings}`}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <Badge
                      variant="secondary"
                      className="pl-2.5 pr-1 gap-1.5 shadow-sm border border-brand-secondary/10"
                    >
                      {activeFilters.ratings}+ Stars
                      <button
                        onClick={() => setRating(null)}
                        className="hover:bg-brand-secondary/20 rounded-full p-0.5 transition-colors"
                        aria-label={`Remove rating filter: ${activeFilters.ratings}+ Stars`}
                      >
                        <X className="h-3 w-3 cursor-pointer" />
                      </button>
                    </Badge>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }
);

export default FilterBar;
