/**
 * Create Non-Commercial Order Page
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useNonCommercialOrders } from '@/hooks/use-non-commercial-orders';
import { useToast } from '@/hooks/use-toast';
import { Input, Select, Textarea, Button } from '@/components/ui';
import { FormSection, FormGrid, FormActions } from '@/components/forms/form-section';
import { createOrderSchema } from '@/lib/validators';
import { CURRENCIES, UNITS } from '@/lib/constants';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

const MOCK_AGREEMENTS = [
  { value: '1', label: 'UN Foundation Agreement' },
  { value: '2', label: 'World Bank Agreement' },
  { value: '3', label: 'UNICEF Agreement' },
];

export default function CreateNonCommercialOrderPage() {
  const router = useRouter();
  const { createOrder } = useNonCommercialOrders();
  const { success, error: showError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm({
    resolver: zodResolver(createOrderSchema),
    mode: 'onChange',
    defaultValues: {
      items: [{ description: '', quantity: 1, unit: 'PCS', unitPrice: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const items = watch('items');
  const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice || 0), 0);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const result = await createOrder({
        ...data,
        orderDate: new Date(data.orderDate).toISOString(),
      });

      if (result) {
        success('Non-commercial order created successfully');
        router.push('/dashboard/non-commercial/orders');
      } else {
        showError('Failed to create order');
      }
    } catch (err: any) {
      showError(err.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting && totalAmount === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Orders', href: '/dashboard/non-commercial/orders' },
          { label: 'Create Order' },
        ]}
      />

      <Header title="Create Non-Commercial Order" subtitle="Submit a new non-commercial order" />

      <div className="px-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white rounded-lg shadow-md p-6">
          {/* Order Details */}
          <FormSection title="Order Details" description="Enter the basic order information">
            <FormGrid columns={2}>
              <div>
                <Select
                  label="Agreement"
                  required
                  options={MOCK_AGREEMENTS}
                  placeholder="Select agreement"
                  {...register('agreementId')}
                  error={errors.agreementId?.message as string}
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
              <div className="col-span-2">
                <Select
                  label="Currency"
                  required
                  options={CURRENCIES}
                  {...register('currency')}
                  error={errors.currency?.message as string}
                />
              </div>
            </FormGrid>

            <div>
              <Textarea
                label="Description"
                required
                placeholder="Enter order description"
                rows={3}
                {...register('description')}
                error={errors.description?.message as string}
              />
            </div>
          </FormSection>

          {/* Order Items */}
          <FormSection title="Order Items" description="Add items to this order">
            <div className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900">Item {index + 1}</h4>
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <FormGrid columns={3}>
                    <div className="col-span-3 md:col-span-1">
                      <Input
                        label="Description"
                        required
                        placeholder="Item description"
                        {...register(`items.${index}.description`)}
                        error={errors.items?.[index]?.description?.message as string}
                      />
                    </div>
                    <div>
                      <Input
                        label="Quantity"
                        type="number"
                        required
                        min="1"
                        {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                        error={errors.items?.[index]?.quantity?.message as string}
                      />
                    </div>
                    <div>
                      <Select
                        label="Unit"
                        required
                        options={UNITS}
                        {...register(`items.${index}.unit`)}
                        error={errors.items?.[index]?.unit?.message as string}
                      />
                    </div>
                    <div>
                      <Input
                        label="Unit Price"
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        {...register(`items.${index}.unitPrice`, { valueAsNumber: true })}
                        error={errors.items?.[index]?.unitPrice?.message as string}
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="form-label">Total</label>
                      <div className="px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium">
                        {(items[index]?.quantity * items[index]?.unitPrice || 0).toFixed(2)}
                      </div>
                    </div>
                  </FormGrid>
                </div>
              ))}

              <button
                type="button"
                onClick={() => append({ description: '', quantity: 1, unit: 'PCS', unitPrice: 0 })}
                className="btn btn-secondary w-full"
              >
                + Add Item
              </button>
            </div>
          </FormSection>

          {/* Summary */}
          <div className="bg-hemin-50 border border-hemin-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Estimated Total Value:</span>
              <span className="text-2xl font-bold text-hemin-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={!isValid || isSubmitting}
            >
              Create Order
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
