'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCommercialOrders } from '@/hooks/use-commercial-orders';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ChevronRight, Plus, Trash2 } from 'lucide-react';

const createOrderSchema = z.object({
  supplierName: z.string().min(1, 'Supplier is required'),
  orderDate: z.string().min(1, 'Order date is required'),
  expectedDeliveryDate: z.string().min(1, 'Expected delivery date is required'),
  currency: z.string().min(1, 'Currency is required'),
  paymentTerms: z.string().optional(),
  incoterms: z.string().optional(),
  description: z.string().optional(),
  items: z.array(z.object({
    description: z.string().min(1, 'Item description is required'),
    quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
    unit: z.string().min(1, 'Unit is required'),
    unitPrice: z.coerce.number().min(0, 'Unit price must be positive'),
    hsCode: z.string().optional(),
    dutyRate: z.coerce.number().optional(),
  })).min(1, 'At least one item is required'),
});

type CreateOrderFormData = z.infer<typeof createOrderSchema>;

export default function CreateOrderPage() {
  const router = useRouter();
  const { createOrder } = useCommercialOrders();
  const { success, error: showError } = useToast();
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, control } = useForm<CreateOrderFormData>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      items: [{ description: '', quantity: 1, unit: 'pieces', unitPrice: 0 }],
    },
  });

  const items = watch('items') || [];

  const onSubmit = async (data: CreateOrderFormData) => {
    const totalAmount = data.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    
    const result = await createOrder({
      ...data,
      totalAmount,
      supplierId: 'auto-generated',
      status: 'DRAFT',
    });

    if (result) {
      success('Order created successfully');
      router.push('/dashboard/commercial/orders');
    } else {
      showError('Failed to create order');
    }
  };

  if (isSubmitting) return <LoadingSpinner />;

  const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0) || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Orders</span>
          <ChevronRight className="w-4 h-4" />
          <span>New</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Create Order</h1>
        <p className="text-gray-600">Create a new commercial order</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Order Information */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Order Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Supplier Name"
              placeholder="Enter supplier name"
              error={errors.supplierName?.message}
              {...register('supplierName')}
            />
            
            <Input
              label="Order Date"
              type="date"
              error={errors.orderDate?.message}
              {...register('orderDate')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Expected Delivery Date"
              type="date"
              error={errors.expectedDeliveryDate?.message}
              {...register('expectedDeliveryDate')}
            />
            
            <Select
              label="Currency"
              options={[
                { label: 'USD - US Dollar', value: 'USD' },
                { label: 'EUR - Euro', value: 'EUR' },
                { label: 'GBP - British Pound', value: 'GBP' },
                { label: 'JPY - Japanese Yen', value: 'JPY' },
              ]}
              error={errors.currency?.message}
              {...register('currency')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Payment Terms"
              options={[
                { label: 'NET 15', value: 'NET 15' },
                { label: 'NET 30', value: 'NET 30' },
                { label: 'NET 45', value: 'NET 45' },
                { label: 'NET 60', value: 'NET 60' },
              ]}
              {...register('paymentTerms')}
            />
            
            <Select
              label="Incoterms"
              options={[
                { label: 'FOB - Free on Board', value: 'FOB' },
                { label: 'CIF - Cost, Insurance, Freight', value: 'CIF' },
                { label: 'DDP - Delivered Duty Paid', value: 'DDP' },
              ]}
              {...register('incoterms')}
            />
          </div>

          <Textarea
            label="Description"
            placeholder="Order description and notes"
            rows={3}
            {...register('description')}
          />
        </div>

        {/* Items */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Order Items</h2>
            <Button type="button" variant="secondary" size="sm">
              <Plus className="w-4 h-4 mr-1" />
              Add Item
            </Button>
          </div>

          <div className="space-y-4">
            {items.map((item, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Description"
                    placeholder="Item description"
                    error={errors.items?.[idx]?.description?.message}
                    {...register(`items.${idx}.description`)}
                  />
                  
                  <Input
                    label="HS Code"
                    placeholder="Optional HS/Tariff code"
                    {...register(`items.${idx}.hsCode`)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Input
                    label="Quantity"
                    type="number"
                    min="1"
                    error={errors.items?.[idx]?.quantity?.message}
                    {...register(`items.${idx}.quantity`)}
                  />
                  
                  <Select
                    label="Unit"
                    options={[
                      { label: 'Pieces', value: 'pieces' },
                      { label: 'Kg', value: 'kg' },
                      { label: 'Meters', value: 'meters' },
                      { label: 'Liters', value: 'liters' },
                    ]}
                    error={errors.items?.[idx]?.unit?.message}
                    {...register(`items.${idx}.unit`)}
                  />
                  
                  <Input
                    label="Unit Price"
                    type="number"
                    step="0.01"
                    min="0"
                    error={errors.items?.[idx]?.unitPrice?.message}
                    {...register(`items.${idx}.unitPrice`)}
                  />
                  
                  <Input
                    label="Duty Rate (%)"
                    type="number"
                    step="0.1"
                    min="0"
                    {...register(`items.${idx}.dutyRate`)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
            <span className="text-2xl font-bold text-blue-600">${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit">Create Order</Button>
        </div>
      </form>
    </div>
  );
}
