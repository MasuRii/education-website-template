import { Check, ChevronDown, Filter, X } from 'lucide-react';
import React, { useState } from 'react';

import { cn } from '../../utils/cn';
import { Badge, Button, Dropdown, DropdownItem } from '../UI';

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

const FilterBar: React.FC<FilterBarProps> = ({
  onFilterChange,
  onSortChange,
  onClearFilters,
  activeFilters,
  currentSort,
  categories,
  className,
}) => {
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
    onFilterChange({ ...activeFilters, ratings: activeFilters.ratings === rating ? null : rating });
  };

  const activeFilterCount =
    activeFilters.categories.length +
    activeFilters.levels.length +
    activeFilters.prices.length +
    (activeFilters.ratings ? 1 : 0);

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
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
                <Button variant="ghost" size="sm" className="font-medium">
                  Category
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            >
              <div className="max-h-60 overflow-y-auto">
                {categories.map((category) => (
                  <DropdownItem
                    key={category.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCategory(category.id);
                    }}
                    className="flex items-center justify-between"
                  >
                    {category.name}
                    {activeFilters.categories.includes(category.id) && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </DropdownItem>
                ))}
              </div>
            </Dropdown>

            <Dropdown
              trigger={
                <Button variant="ghost" size="sm" className="font-medium">
                  Level
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            >
              {LEVELS.map((level) => (
                <DropdownItem
                  key={level.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLevel(level.value);
                  }}
                  className="flex items-center justify-between"
                >
                  {level.label}
                  {activeFilters.levels.includes(level.value) && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </DropdownItem>
              ))}
            </Dropdown>

            <Dropdown
              trigger={
                <Button variant="ghost" size="sm" className="font-medium">
                  Price
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            >
              {PRICES.map((price) => (
                <DropdownItem
                  key={price.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePrice(price.value);
                  }}
                  className="flex items-center justify-between"
                >
                  {price.label}
                  {activeFilters.prices.includes(price.value) && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </DropdownItem>
              ))}
            </Dropdown>

            <Dropdown
              trigger={
                <Button variant="ghost" size="sm" className="font-medium">
                  Ratings
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            >
              {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                <DropdownItem
                  key={rating}
                  onClick={(e) => {
                    e.stopPropagation();
                    setRating(rating);
                  }}
                  className="flex items-center justify-between"
                >
                  {rating}+ Stars
                  {activeFilters.ratings === rating && <Check className="h-4 w-4 text-primary" />}
                </DropdownItem>
              ))}
            </Dropdown>

            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-gray-500">
                Clear all
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
          <Dropdown
            align="right"
            trigger={
              <Button variant="ghost" size="sm" className="font-medium">
                {SORTS.find((s) => s.value === currentSort)?.label || 'Sort'}
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            }
          >
            {SORTS.map((sort) => (
              <DropdownItem
                key={sort.value}
                onClick={() => onSortChange(sort.value)}
                className={cn(currentSort === sort.value && 'bg-primary/5 text-primary font-medium')}
              >
                {sort.label}
              </DropdownItem>
            ))}
          </Dropdown>
        </div>
      </div>

      {/* Mobile Filters Content */}
      {isMobileFiltersOpen && (
        <div className="lg:hidden p-4 bg-gray-50 rounded-lg space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Filters</h3>
            <Button variant="ghost" size="icon" onClick={() => setIsMobileFiltersOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Categories</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category.id}
                  variant={activeFilters.categories.includes(category.id) ? 'primary' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleCategory(category.id)}
                >
                  {category.name}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Level</h4>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((level) => (
                <Badge
                  key={level.value}
                  variant={activeFilters.levels.includes(level.value) ? 'primary' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleLevel(level.value)}
                >
                  {level.label}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Price</h4>
            <div className="flex flex-wrap gap-2">
              {PRICES.map((price) => (
                <Badge
                  key={price.value}
                  variant={activeFilters.prices.includes(price.value) ? 'primary' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => togglePrice(price.value)}
                >
                  {price.label}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t flex gap-4">
            <Button className="flex-1" onClick={() => setIsMobileFiltersOpen(false)}>
              Apply Filters
            </Button>
            {activeFilterCount > 0 && (
              <Button variant="outline" onClick={onClearFilters}>
                Reset
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Active Filters Summary (Desktop) */}
      {activeFilterCount > 0 && (
        <div className="hidden lg:flex flex-wrap gap-2">
          {activeFilters.categories.map((id) => (
            <Badge key={id} variant="secondary" className="gap-1">
              {categories.find((c) => c.id === id)?.name}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleCategory(id)} />
            </Badge>
          ))}
          {activeFilters.levels.map((level) => (
            <Badge key={level} variant="secondary" className="gap-1">
              {LEVELS.find((l) => l.value === level)?.label}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleLevel(level)} />
            </Badge>
          ))}
          {activeFilters.prices.map((price) => (
            <Badge key={price} variant="secondary" className="gap-1">
              {PRICES.find((p) => p.value === price)?.label}
              <X className="h-3 w-3 cursor-pointer" onClick={() => togglePrice(price)} />
            </Badge>
          ))}
          {activeFilters.ratings && (
            <Badge variant="secondary" className="gap-1">
              {activeFilters.ratings}+ Stars
              <X className="h-3 w-3 cursor-pointer" onClick={() => setRating(null)} />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
