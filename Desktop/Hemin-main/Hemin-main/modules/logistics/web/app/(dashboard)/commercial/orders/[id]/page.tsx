'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCommercialOrders } from '@/hooks/use-commercial-orders';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ConfirmModal } from '@/components/modals/confirm-modal';
import { CommercialOrder } from '@/types/logistics';
import { ChevronRight, Edit, Trash2, FileText, Download } from 'lucide-react';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const { getOrderById, deleteOrder } = useCommercialOrders();
  const { success, error: showError } = useToast();
  const [order, setOrder] = useState<CommercialOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      const result = await getOrderById(id);
      if (result) {
        setOrder(result);
      } else {
        showError('Order not found');
        router.push('/dashboard/commercial/orders');
      }
      setLoading(false);
    };

    fetchOrder();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    const result = await deleteOrder(id);
    setDeleting(false);

    if (result) {
      success('Order deleted successfully');
      router.push('/dashboard/commercial/orders');
    } else {
      showError('Failed to delete order');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      DRAFT: 'gray',
      PENDING: 'yellow',
      CONFIRMED: 'blue',
      PROCESSING: 'purple',
      PARTIALLY_SHIPPED: 'blue',
      SHIPPED: 'indigo',
      IN_TRANSIT: 'indigo',
      DELIVERED: 'green',
      COMPLETED: 'green',
      CANCELLED: 'red',
      ON_HOLD: 'orange',
    };
    return colors[status] || 'gray';
  };

  if (loading) return <LoadingSpinner />;
  if (!order) return null;

  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);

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
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{order.orderNumber}</h1>
            <p className="text-gray-600">{order.description}</p>
          </div>
          <div className="flex gap-2">
            <Link href={`/dashboard/commercial/orders/${id}/edit`}>
              <Button variant="secondary" size="sm">
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </Link>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setDeleteConfirm(true)}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Status and Key Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Status</p>
          <Badge variant={getStatusColor(order.status)} label={order.status} />
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Order Date</p>
          <p className="font-semibold text-gray-900">{new Date(order.orderDate).toLocaleDateString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Expected Delivery</p>
          <p className="font-semibold text-gray-900">{new Date(order.expectedDeliveryDate).toLocaleDateString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Total Amount</p>
          <p className="text-2xl font-bold text-blue-600">${order.totalAmount.toLocaleString()}</p>
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Order Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Supplier</p>
            <p className="font-semibold text-gray-900">{order.supplierName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Currency</p>
            <p className="font-semibold text-gray-900">{order.currency}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Payment Terms</p>
            <p className="font-semibold text-gray-900">{order.paymentTerms || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Incoterms</p>
            <p className="font-semibold text-gray-900">{order.incoterms || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Order Items ({totalItems} items)</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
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
              <tr className="bg-gray-50 border-t-2 border-gray-200">
                <td colSpan={5} className="px-4 py-3 text-right font-semibold text-gray-900">Total:</td>
                <td className="px-4 py-3 text-right font-bold text-lg text-blue-600">${order.totalAmount.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Related Documents */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Related Documents</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href={`/dashboard/commercial/proforma?orderId=${id}`}>
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileText className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-sm font-medium text-gray-700">Proforma Invoice</p>
            </button>
          </Link>
          <Link href={`/dashboard/commercial/customs?orderId=${id}`}>
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileText className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-sm font-medium text-gray-700">Customs Declaration</p>
            </button>
          </Link>
          <Link href={`/dashboard/commercial/permits?orderId=${id}`}>
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileText className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-sm font-medium text-gray-700">Permits</p>
            </button>
          </Link>
          <Link href={`/dashboard/commercial/shipments?orderId=${id}`}>
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileText className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-sm font-medium text-gray-700">Shipments</p>
            </button>
          </Link>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-end">
        <Button variant="secondary" onClick={() => router.back()}>
          Back
        </Button>
        <Button>
          <Download className="w-4 h-4 mr-1" />
          Export
        </Button>
      </div>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirm}
        title="Delete Order"
        message="Are you sure you want to delete this order? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        isLoading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm(false)}
        variant="danger"
      />
    </div>
  );
}
