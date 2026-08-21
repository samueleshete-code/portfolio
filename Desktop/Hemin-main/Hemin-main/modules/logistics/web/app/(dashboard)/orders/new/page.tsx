/**
 * Create new order page
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useOrders } from '@/hooks/use-orders';
import { useToast } from '@/hooks/use-toast';
import { Input, Select, Textarea, Button } from '@/components/ui';
import { FormSection, FormGrid, FormActions } from '@/components/forms/form-section';
import { createOrderSchema, CreateOrderInput } from '@/lib/validators';
import { CURRENCIES, UNITS } from '@/lib/constants';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

// Mock suppliers - replace with actual API call
const MOCK_SUPPLIERS = [
  { value: '1', label: 'Supplier A' },
  { value: '2', label: 'Supplier B' },
  { value: '3', label: 'Supplier C' },
];

export default function CreateOrderPage() {
  const router = useRouter();
  const { createOrder } = useOrders();
  const { success, error: showError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<CreateOrderInput>({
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

  const onSubmit = async (data: CreateOrderInput) => {
    setIsSubmitting(true);
    try {
      const result = await createOrder({
        ...data,
        orderDate: new Date(data.orderDate).toISOString(),
        deliveryDate: data.deliveryDate ? new Date(data.deliveryDate).toISOString() : undefined,
      });

      if (result) {
        success('Order created successfully');
        router.push('/dashboard/orders');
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
          { label: 'Orders', href: '/dashboard/orders' },
          { label: 'Create Order' },
        ]}
      />

      <Header title="Create Order" subtitle="Add a new order to the system" />

      <div className="px-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white rounded-lg shadow-md p-6">
          {/* Order Details Section */}
          <FormSection title="Order Details" description="Enter the basic order information">
            <FormGrid columns={2}>
              <div>
                <Select
                  label="Supplier"
                  required
                  options={MOCK_SUPPLIERS}
                  placeholder="Select a supplier"
                  {...register('supplierId')}
                  error={errors.supplierId?.message}
                />
              </div>
              <div>
                <Input
                  label="Order Date"
                  type="date"
                  required
                  {...register('orderDate')}
                  error={errors.orderDate?.message}
                />
              </div>
              <div>
                <Input
                  label="Delivery Date"
                  type="date"
                  {...register('deliveryDate')}
                  error={errors.deliveryDate?.message}
                />
              </div>
              <div>
                <Select
                  label="Currency"
                  required
                  options={CURRENCIES}
                  {...register('currency')}
                  error={errors.currency?.message}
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
                error={errors.description?.message}
              />
            </div>
          </FormSection>

          {/* Order Items Section */}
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
                        error={errors.items?.[index]?.description?.message}
                      />
                    </div>
                    <div>
                      <Input
                        label="Quantity"
                        type="number"
                        required
                        min="1"
                        {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                        error={errors.items?.[index]?.quantity?.message}
                      />
                    </div>
                    <div>
                      <Select
                        label="Unit"
                        required
                        options={UNITS}
                        {...register(`items.${index}.unit`)}
                        error={errors.items?.[index]?.unit?.message}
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
                        error={errors.items?.[index]?.unitPrice?.message}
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

          {/* Summary Section */}
          <div className="bg-hemin-50 border border-hemin-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
              <span className="text-2xl font-bold text-hemin-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Form Actions */}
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
