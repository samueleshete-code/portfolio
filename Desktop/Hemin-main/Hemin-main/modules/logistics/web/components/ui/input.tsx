/**
 * Input component
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, required, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className={cn('form-label', required && 'form-label-required')}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn('form-input', error && 'border-red-500 focus:ring-red-500 focus:border-red-500', className)}
          {...props}
        />
        {error && <p className="form-error">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
