import { useCallback, useMemo, useState } from 'react';

interface UsePaginationProps {
  totalItems: number;
  itemsPerPage: number;
  initialPage?: number;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  nextPage: () => void;
  prevPage: () => void;
  setPage: (page: number) => void;
  startIndex: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Custom hook for managing pagination state.
 *
 * @param totalItems Total number of items to paginate
 * @param itemsPerPage Number of items per page
 * @param initialPage Initial page number (defaults to 1)
 * @returns Pagination state and control functions
 */
export const usePagination = ({
  totalItems,
  itemsPerPage,
  initialPage = 1,
}: UsePaginationProps): UsePaginationReturn => {
  const [pageState, setPageState] = useState(initialPage);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalItems / itemsPerPage)),
    [totalItems, itemsPerPage]
  );

  // Derive the current page, ensuring it's within bounds
  const currentPage = Math.min(Math.max(1, pageState), totalPages);

  // Sync internal state when props change or current page is clamped
  // This ensures that the state doesn't stay on an invalid page
  if (pageState !== currentPage) {
    setPageState(currentPage);
  }

  const setPage = useCallback(
    (page: number) => {
      const pageNumber = Math.max(1, Math.min(page, totalPages));
      setPageState(pageNumber);
    },
    [totalPages]
  );

  const nextPage = useCallback(() => {
    setPage(currentPage + 1);
  }, [currentPage, setPage]);

  const prevPage = useCallback(() => {
    setPage(currentPage - 1);
  }, [currentPage, setPage]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return {
    currentPage,
    totalPages,
    nextPage,
    prevPage,
    setPage,
    startIndex,
    endIndex,
    hasNextPage,
    hasPrevPage,
  };
};
