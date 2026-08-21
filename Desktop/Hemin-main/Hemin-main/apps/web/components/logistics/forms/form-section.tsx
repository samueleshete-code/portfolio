/**
 * Reusable form section wrapper
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({ title, description, children, className }) => {
  return (
    <div className={cn('form-group space-y-4', className)}>
      <div>
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
};

interface FormGridProps {
  columns?: number;
  children: React.ReactNode;
  className?: string;
}

export const FormGrid: React.FC<FormGridProps> = ({ columns = 2, children, className }) => {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-4', columnClasses[columns as keyof typeof columnClasses], className)}>
      {children}
    </div>
  );
};

interface FormRowProps {
  children: React.ReactNode;
  className?: string;
}

export const FormRow: React.FC<FormRowProps> = ({ children, className }) => {
  return <div className={cn('flex gap-4', className)}>{children}</div>;
};

interface FormFieldProps {
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({ children, className }) => {
  return <div className={cn('flex-1', className)}>{children}</div>;
};

interface FormActionsProps {
  onSubmit?: () => void;
  onCancel?: () => void;
  submitText?: string;
  cancelText?: string;
  isLoading?: boolean;
  layout?: 'horizontal' | 'vertical';
  className?: string;
  children?: React.ReactNode;
}

export const FormActions: React.FC<FormActionsProps> = ({
  onSubmit,
  onCancel,
  submitText = 'Submit',
  cancelText = 'Cancel',
  isLoading = false,
  layout = 'horizontal',
  className,
  children,
}) => {
  if (children) {
    return <div className={cn('flex gap-2', className)}>{children}</div>;
  }

  return (
    <div
      className={cn(
        'flex gap-2',
        layout === 'vertical' ? 'flex-col' : 'justify-end',
        className
      )}
    >
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
          disabled={isLoading}
        >
          {cancelText}
        </button>
      )}
      {onSubmit && (
        <button
          type="button"
          onClick={onSubmit}
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Loading...' : submitText}
        </button>
      )}
    </div>
  );
};
