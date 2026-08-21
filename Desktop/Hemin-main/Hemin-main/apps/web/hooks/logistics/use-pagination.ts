/**
 * Custom hook for pagination
 */

import { useState, useCallback } from 'react';
import { DEFAULT_PAGINATION_LIMIT } from '@/lib/constants';

export interface UsePaginationParams {
  initialPage?: number;
  initialLimit?: number;
}

export function usePagination({ initialPage = 1, initialLimit = DEFAULT_PAGINATION_LIMIT }: UsePaginationParams = {}) {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [total, setTotal] = useState(0);

  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;

  const goToPage = useCallback((newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setPage(newPage);
    }
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  }, [page, totalPages]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  }, [page]);

  const changeLimit = useCallback((newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  }, []);

  const setTotalRecords = useCallback((newTotal: number) => {
    setTotal(newTotal);
    if (page > Math.ceil(newTotal / limit) && newTotal > 0) {
      setPage(1);
    }
  }, [page, limit]);

  const reset = useCallback(() => {
    setPage(initialPage);
    setLimit(initialLimit);
    setTotal(0);
  }, [initialPage, initialLimit]);

  return {
    page,
    limit,
    total,
    totalPages,
    offset,
    goToPage,
    nextPage,
    prevPage,
    changeLimit,
    setTotalRecords,
    reset,
  };
}
