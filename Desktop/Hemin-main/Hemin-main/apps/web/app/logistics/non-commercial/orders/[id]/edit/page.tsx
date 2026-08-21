/**
 * Edit Non-Commercial Order Page
 */

'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useToast } from '@/hooks/use-toast';
import { Input, Select, Textarea, Button } from '@/components/ui';
import { FormSection, FormGrid } from '@/components/forms/form-section';
import { createOrderSchema } from '@/lib/validators';
import { CURRENCIES } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';

const mockOrder = {
  id: '1',
  orderNumber: 'NC-2026-001',
  agreementId: '1',
  status: 'APPROVED',
  orderDate: '2026-08-15',
  description: 'Emergency relief supplies',
  currency: 'USD',
};

export default function EditOrderPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error: showError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(createOrderSchema),
    mode: 'onChange',
    defaultValues: mockOrder,
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      // Update order
      success('Order updated successfully');
      router.push(`/dashboard/non-commercial/orders/${params.id}`);
    } catch (err: any) {
      showError(err.message || 'Failed to update order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Orders', href: '/dashboard/non-commercial/orders' },
          { label: mockOrder.orderNumber, href: `/dashboard/non-commercial/orders/${params.id}` },
          { label: 'Edit' },
        ]}
      />

      <Header title="Edit Order" subtitle={`Update ${mockOrder.orderNumber}`} />

      <div className="px-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white rounded-lg shadow-md p-6">
          {/* Status */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-2">Current Status</p>
            <Badge status={mockOrder.status} />
          </div>

          {/* Order Details */}
          <FormSection title="Order Details">
            <FormGrid columns={2}>
              <div>
                <Input
                  label="Order Number"
                  disabled
                  value={mockOrder.orderNumber}
                />
              </div>
              <div>
                <Input
                  label="Order Date"
                  type="date"
                  required
                  {...register('orderDate')}
                  error={errors.orderDate?.message as string}
                />
              </div>
            </FormGrid>

            <div>
              <Textarea
                label="Description"
                required
                rows={4}
                {...register('description')}
                error={errors.description?.message as string}
              />
            </div>

            <div>
              <Select
                label="Currency"
                required
                options={CURRENCIES}
                {...register('currency')}
                error={errors.currency?.message as string}
              />
            </div>
          </FormSection>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <Link href={`/dashboard/non-commercial/orders/${params.id}`}>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={!isValid || isSubmitting}
            >
              Update Order
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
