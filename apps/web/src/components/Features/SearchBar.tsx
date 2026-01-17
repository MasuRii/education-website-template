import { Search } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';
import { Button } from '../UI';
import Input from '../UI/Input';

export interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
  showButton?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search courses...',
  onSearch,
  className,
  showButton = false,
}) => {
  const [query, setQuery] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('relative flex w-full items-center gap-2', className)}
    >
      <div className="relative flex-1">
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          leftIcon={<Search className="h-4 w-4" />}
          className="w-full"
        />
      </div>
      {showButton && (
        <Button type="submit" className="h-10 px-4">
          Search
        </Button>
      )}
    </form>
  );
};

export default SearchBar;
