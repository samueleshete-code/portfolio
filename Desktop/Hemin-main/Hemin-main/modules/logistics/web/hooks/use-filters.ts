/**
 * Custom hook for table/list filtering
 */

import { useState, useCallback } from 'react';
import { FilterConfig } from '@/types/common';

export interface UseFiltersParams {
  initialFilters?: FilterConfig;
}

export function useFilters({ initialFilters = {} }: UseFiltersParams = {}) {
  const [filters, setFilters] = useState<FilterConfig>(initialFilters);
  const [searchQuery, setSearchQuery] = useState('');

  const updateFilter = useCallback((key: string, value: string | number | boolean | string[]) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const removeFilter = useCallback((key: string) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  }, []);

  const updateSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setSearchQuery('');
  }, []);

  const hasActiveFilters = useCallback(() => {
    return Object.keys(filters).length > 0 || searchQuery.length > 0;
  }, [filters, searchQuery]);

  return {
    filters,
    searchQuery,
    updateFilter,
    removeFilter,
    updateSearch,
    clearFilters,
    hasActiveFilters: hasActiveFilters(),
  };
}
