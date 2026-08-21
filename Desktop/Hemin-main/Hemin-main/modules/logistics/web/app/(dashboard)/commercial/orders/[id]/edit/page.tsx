'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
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
import { CommercialOrder } from '@/types/logistics';
import { ChevronRight } from 'lucide-react';

const updateOrderSchema = z.object({
  orderDate: z.string().min(1, 'Order date is required'),
  expectedDeliveryDate: z.string().min(1, 'Expected delivery date is required'),
  description: z.string().optional(),
});

type UpdateOrderFormData = z.infer<typeof updateOrderSchema>;

export default function EditOrderPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const { getOrderById, updateOrder } = useCommercialOrders();
  const { success, error: showError } = useToast();
  const [order, setOrder] = useState<CommercialOrder | null>(null);
  const [loading, setLoading] = useState(true);
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<UpdateOrderFormData>({
    resolver: zodResolver(updateOrderSchema),
  });

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      const result = await getOrderById(id);
      if (result) {
        setOrder(result);
        reset({
          orderDate: new Date(result.orderDate).toISOString().split('T')[0],
          expectedDeliveryDate: new Date(result.expectedDeliveryDate).toISOString().split('T')[0],
          description: result.description,
        });
      } else {
        showError('Order not found');
        router.push('/dashboard/commercial/orders');
      }
      setLoading(false);
    };

    fetchOrder();
  }, [id]);

  const onSubmit = async (data: UpdateOrderFormData) => {
    const result = await updateOrder(id, data);

    if (result) {
      success('Order updated successfully');
      router.push(`/dashboard/commercial/orders/${id}`);
    } else {
      showError('Failed to update order');
    }
  };

  if (loading || !order) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Orders</span>
          <ChevronRight className="w-4 h-4" />
          <span>{order.orderNumber}</span>
          <ChevronRight className="w-4 h-4" />
          <span>Edit</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Order</h1>
        <p className="text-gray-600">Update order information</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Order Information */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Order Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Order Number</label>
              <input
                type="text"
                disabled
                value={order.orderNumber}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
              <input
                type="text"
                disabled
                value={order.supplierName}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Order Date"
              type="date"
              error={errors.orderDate?.message}
              {...register('orderDate')}
            />
            
            <Input
              label="Expected Delivery Date"
              type="date"
              error={errors.expectedDeliveryDate?.message}
              {...register('expectedDeliveryDate')}
            />
          </div>

          <Textarea
            label="Description"
            placeholder="Order description and notes"
            rows={3}
            error={errors.description?.message}
            {...register('description')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Amount</label>
              <input
                type="text"
                disabled
                value={`$${order.totalAmount.toLocaleString()}`}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <input
                type="text"
                disabled
                value={order.status}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
          </div>
        </div>

        {/* Order Items (Read-only) */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Order Items</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Description</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">HS Code</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Qty</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Unit</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Unit Price</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-900">{item.description}</td>
                    <td className="px-4 py-3 text-gray-600">{item.hsCode || '-'}</td>
                    <td className="px-4 py-3 text-right text-gray-900 font-medium">{item.quantity}</td>
                    <td className="px-4 py-3 text-gray-600">{item.unit}</td>
                    <td className="px-4 py-3 text-right text-gray-900">${item.unitPrice.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-gray-900 font-semibold">${item.totalPrice.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-600 text-center pt-4">Items cannot be edited. Create a new order if you need to change items.</p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
