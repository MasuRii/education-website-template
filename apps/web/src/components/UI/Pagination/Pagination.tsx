import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from 'lucide-react';
import React from 'react';

import { slideInUp } from '../../../animations/variants';
import { cn } from '../../../utils/cn';
import Button from '../Button';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  maxVisiblePages?: number;
  showFirstLast?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
  maxVisiblePages = 5,
  showFirstLast = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(
        1,
        currentPage - Math.floor(maxVisiblePages / 2)
      );
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      if (endPage === totalPages) {
        startPage = Math.max(1, totalPages - maxVisiblePages + 1);
      }

      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) pages.push('ellipsis');
      }

      for (let i = startPage; i <= endPage; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) pages.push('ellipsis');
        pages.push(totalPages);
      }
    }

    // Ensure 1 and totalPages are always there and not duplicated
    const uniquePages: (number | string)[] = [];
    pages.forEach((p) => {
      if (!uniquePages.includes(p)) uniquePages.push(p);
    });

    return uniquePages;
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const pages = getPageNumbers();

  return (
    <motion.nav
      variants={slideInUp}
      initial="hidden"
      animate="visible"
      className={cn('flex items-center justify-center space-x-2', className)}
      aria-label="Pagination"
    >
      {showFirstLast && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
          className="hidden px-2 sm:flex"
          aria-label="Go to first page"
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-2"
        aria-label="Go to previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <div className="flex items-center space-x-1">
        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <motion.div
              key={`ellipsis-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex h-8 w-8 items-center justify-center"
              aria-hidden="true"
            >
              <MoreHorizontal className="h-4 w-4 text-gray-400" />
            </motion.div>
          ) : (
            <Button
              key={page}
              variant="ghost"
              size="sm"
              onClick={() => handlePageChange(page as number)}
              className={cn(
                'relative h-8 w-8 p-0 hover:bg-gray-100',
                currentPage === page &&
                  'text-white hover:bg-transparent hover:text-white'
              )}
              aria-current={currentPage === page ? 'page' : undefined}
              aria-label={`Page ${page}`}
            >
              {currentPage === page && (
                <motion.div
                  layoutId="pagination-active"
                  className="absolute inset-0 z-0 rounded-md bg-brand-primary"
                  transition={{
                    type: 'spring',
                    bounce: 0.2,
                    duration: shouldReduceMotion ? 0 : 0.5,
                  }}
                />
              )}
              <span className="relative z-10">{page}</span>
            </Button>
          )
        )}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-2"
        aria-label="Go to next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {showFirstLast && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="hidden px-2 sm:flex"
          aria-label="Go to last page"
        >
          <ChevronsRight className="h-4 w-4" />
        </Button>
      )}
    </motion.nav>
  );
};

export default Pagination;
