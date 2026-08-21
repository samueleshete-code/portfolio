/**
 * Select component
 */

import React from 'react';
import { cn } from '@/lib/utils';
import { SelectOption } from '@/types/common';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  required?: boolean;
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, options, required, placeholder, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className={cn('form-label', required && 'form-label-required')}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={cn('form-select', error && 'border-red-500 focus:ring-red-500 focus:border-red-500', className)}
          {...props}
        >
          {placeholder && (
            <option value="" disabled selected>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="form-error">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
