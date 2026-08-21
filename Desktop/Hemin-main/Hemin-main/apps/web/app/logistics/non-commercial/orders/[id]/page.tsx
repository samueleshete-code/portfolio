/**
 * Non-Commercial Order Detail Page
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useNonCommercialOrders } from '@/hooks/use-non-commercial-orders';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ConfirmModal } from '@/components/modals/base-modal';
import { formatDate, formatCurrency } from '@/lib/utils';
import { NonCommercialOrderNC } from '@/types/logistics';

// Mock order detail
const mockOrder: NonCommercialOrderNC = {
  id: '1',
  orderNumber: 'NC-2026-001',
  agreementId: '1',
  agreementNumber: 'AG-2026-001',
  donorId: '1',
  donorName: 'UN Foundation',
  status: 'INSPECTION' as any,
  orderDate: new Date('2026-08-15'),
  description: 'Emergency relief supplies for affected regions',
  items: [
    {
      id: '1',
      orderId: '1',
      description: 'Medical Supplies Kit',
      quantity: 100,
      unit: 'BOX',
      estimatedValue: 50000,
      actualValue: 50000,
    },
    {
      id: '2',
      orderId: '1',
      description: 'Food Rations',
      quantity: 500,
      unit: 'CTN',
      estimatedValue: 75000,
      actualValue: 75000,
    },
  ],
  estimatedValue: 125000,
  actualValue: 125000,
  currency: 'USD',
  createdAt: new Date('2026-08-15'),
  updatedAt: new Date('2026-08-20'),
};

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getOrderById } = useNonCommercialOrders();
  const { success, error: showError } = useToast();
  const [order, setOrder] = useState<NonCommercialOrderNC | null>(mockOrder);
  const [loading, setLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const result = await getOrderById(params.id as string);
        if (result) {
          setOrder(result);
        }
      } catch (err: any) {
        showError('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
    }
  }, [params.id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!order) {
    return (
      <div className="space-y-6">
        <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Orders' }]} />
        <Header title="Order Not Found" />
        <div className="px-6">
          <div className="alert alert-error">Order could not be found</div>
          <Link href="/dashboard/non-commercial/orders">
            <Button className="mt-4">Back to Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Orders', href: '/dashboard/non-commercial/orders' },
          { label: order.orderNumber },
        ]}
      />

      <Header
        title={order.orderNumber}
        subtitle={order.description}
        actions={
          <div className="flex gap-2">
            <Link href={`/dashboard/non-commercial/orders/${order.id}/edit`}>
              <Button variant="outline">Edit</Button>
            </Link>
            <Button variant="danger" onClick={() => setShowDeleteConfirm(true)}>
              Delete
            </Button>
          </div>
        }
      />

      <div className="px-6 space-y-6">
        {/* Header Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-1">Order #</p>
            <p className="text-lg font-semibold text-gray-900">{order.orderNumber}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-1">Agreement</p>
            <p className="text-lg font-semibold text-gray-900">{order.agreementNumber}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <Badge status={order.status} />
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-1">Order Date</p>
            <p className="text-lg font-semibold text-gray-900">{formatDate(order.orderDate)}</p>
          </div>
        </div>

        {/* Donor Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Donor Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Donor Name</p>
              <p className="font-medium text-gray-900">{order.donorName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Donor ID</p>
              <p className="font-medium text-gray-900">{order.donorId}</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Unit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Estimated Value</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actual Value</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm">{item.description}</td>
                    <td className="px-6 py-4 text-sm">{item.quantity}</td>
                    <td className="px-6 py-4 text-sm">{item.unit}</td>
                    <td className="px-6 py-4 text-sm">${item.estimatedValue.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">${item.actualValue.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-hemin-50 border border-hemin-200 rounded-lg p-6">
            <h4 className="text-sm text-gray-600 mb-2">Estimated Total Value</h4>
            <p className="text-3xl font-bold text-hemin-600">${order.estimatedValue.toLocaleString()}</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="text-sm text-gray-600 mb-2">Actual Total Value</h4>
            <p className="text-3xl font-bold text-blue-600">${order.actualValue.toLocaleString()}</p>
          </div>
        </div>

        {/* Metadata */}
        <div className="bg-gray-50 rounded-lg p-6 text-sm text-gray-600">
          <p>Created: {formatDate(order.createdAt)}</p>
          <p>Last Updated: {formatDate(order.updatedAt)}</p>
        </div>

        {/* Related Links */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Related</h3>
          <div className="flex flex-wrap gap-2">
            <Link href={`/dashboard/non-commercial/inspection?orderId=${order.id}`}>
              <Button variant="outline">View Inspection</Button>
            </Link>
            <Link href={`/dashboard/non-commercial/acceptance?orderId=${order.id}`}>
              <Button variant="outline">View Acceptance</Button>
            </Link>
            <Link href={`/dashboard/non-commercial/exceptions?orderId=${order.id}`}>
              <Button variant="outline">View Exceptions</Button>
            </Link>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={async () => {
          // Handle delete
          success('Order deleted successfully');
          router.push('/dashboard/non-commercial/orders');
        }}
        title="Delete Order"
        message="Are you sure you want to delete this order?"
        isDangerous
      />
    </div>
  );
}
