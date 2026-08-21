/**
 * Textarea component
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, required, rows = 4, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className={cn('form-label', required && 'form-label-required')}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={cn('form-textarea', error && 'border-red-500 focus:ring-red-500 focus:border-red-500', className)}
          {...props}
        />
        {error && <p className="form-error">{error}</p>}
        {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
