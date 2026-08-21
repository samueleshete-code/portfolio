/**
 * Table filters and search component
 */

'use client';

import React, { useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { SelectOption } from '@/types/common';

interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date';
  options?: SelectOption[];
  placeholder?: string;
}

interface TableFiltersProps {
  fields: FilterField[];
  onFilter: (filters: Record<string, string | number | boolean | string[]>) => void;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
  hasActiveFilters?: boolean;
  className?: string;
}

export function TableFilters({
  fields,
  onFilter,
  onSearchChange,
  onClearFilters,
  hasActiveFilters = false,
  className,
}: TableFiltersProps) {
  const [filters, setFilters] = React.useState<Record<string, string>>({});
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleFilterChange = useCallback(
    (key: string, value: string) => {
      const newFilters = { ...filters, [key]: value };
      setFilters(newFilters);
      onFilter(Object.fromEntries(Object.entries(newFilters).filter(([, v]) => v)));
    },
    [filters, onFilter]
  );

  const handleSearchChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
      onSearchChange(query);
    },
    [onSearchChange]
  );

  const handleClear = useCallback(() => {
    setFilters({});
    setSearchQuery('');
    onClearFilters();
  }, [onClearFilters]);

  return (
    <div className={cn('card space-y-4', className)}>
      {/* Search */}
      <div className="flex-1">
        <Input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Filter Fields */}
      {fields.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {fields.map((field) => (
            <div key={field.key}>
              {field.type === 'select' ? (
                <Select
                  options={field.options || []}
                  placeholder={field.placeholder || `Filter by ${field.label}`}
                  value={filters[field.key] || ''}
                  onChange={(e) => handleFilterChange(field.key, e.target.value)}
                />
              ) : field.type === 'date' ? (
                <Input
                  type="date"
                  placeholder={field.placeholder || field.label}
                  value={filters[field.key] || ''}
                  onChange={(e) => handleFilterChange(field.key, e.target.value)}
                />
              ) : (
                <Input
                  placeholder={field.placeholder || field.label}
                  value={filters[field.key] || ''}
                  onChange={(e) => handleFilterChange(field.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={handleClear}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}

interface QuickFilterProps {
  options: SelectOption[];
  onChange: (value: string | null) => void;
  label?: string;
  className?: string;
}

export function QuickFilter({ options, onChange, label = 'Status', className }: QuickFilterProps) {
  const [active, setActive] = React.useState<string | null>(null);

  const handleClick = (value: string) => {
    const newActive = active === value ? null : value;
    setActive(newActive);
    onChange(newActive);
  };

  return (
    <div className={cn('flex gap-2', className)}>
      <span className="text-sm font-medium text-gray-700">{label}:</span>
      <div className="flex gap-2 flex-wrap">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleClick(String(option.value))}
            className={cn(
              'px-3 py-1 rounded-full text-sm font-medium transition-colors',
              active === String(option.value)
                ? 'bg-hemin-500 text-white'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
