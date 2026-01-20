/* eslint-disable react/prop-types */
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import React from 'react';

import { useThemeStore } from '../../store/useThemeStore';
import { cn } from '../../utils/cn';
import { Button } from '../UI';
import Input from '../UI/Input';

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onSearch?: (query: string) => void;
  className?: string;
  showButton?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = React.memo(
  function SearchBar({
    placeholder = 'Search courses...',
    value = '',
    onSearch,
    className,
    showButton = false,
  }) {
    const [query, setQuery] = React.useState(value);
    const [isFocused, setIsFocused] = React.useState(false);
    const [prevValue, setPrevValue] = React.useState(value);
    const theme = useThemeStore((state) => state.theme);

    // Sync internal state when external value changes
    if (prevValue !== value) {
      setPrevValue(value);
      setQuery(value);
    }


    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSearch?.(query);
    };

    const handleClear = () => {
      setQuery('');
      onSearch?.('');
    };

    return (
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('relative flex w-full items-center gap-2', className)}
      >
        <div className="relative flex-1">
          <Input
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            leftIcon={
              <motion.div
                animate={{
                  scale: isFocused ? 1.2 : 1,
                  color: isFocused
                    ? '#2563eb' // --color-brand-primary
                    : theme === 'dark'
                      ? '#a3a3a3' // --color-text-tertiary (dark)
                      : '#737373', // --color-text-tertiary (light)
                }}
              >
                <Search className="h-4 w-4" />
              </motion.div>
            }
            rightIcon={
              <AnimatePresence>
                {query && (
                  <motion.button
                    key="clear-search"
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={handleClear}
                    className="rounded-full p-1 hover:bg-surface-secondary transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-3 w-3" />
                  </motion.button>
                )}
              </AnimatePresence>
            }
            className={cn(
              'w-full transition-all duration-300',
              isFocused && 'shadow-md shadow-brand-primary/10'
            )}
          />
        </div>
        {showButton && (
          <Button
            type="submit"
            className="h-10 px-4 whitespace-nowrap"
            variant={isFocused ? 'primary' : 'outline'}
          >
            Search
          </Button>
        )}
      </motion.form>
    );
  }
);

export default SearchBar;
