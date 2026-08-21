'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCommercialOrders } from '@/hooks/use-commercial-orders';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { useToast } from '@/hooks/use-toast';
import { BaseTable } from '@/components/tables/base-table';
import { TableFilters } from '@/components/tables/table-filters';
import { TablePagination } from '@/components/tables/table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ConfirmModal } from '@/components/modals/confirm-modal';
import { ChevronRight, Trash2 } from 'lucide-react';
import { CommercialOrderStatus } from '@/types/logistics';

export default function CommercialOrdersPage() {
  const { orders, loading, error, fetchOrders, deleteOrder } = useCommercialOrders();
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters();
  const { success, error: showError } = useToast();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, [page, limit, filters]);

  useEffect(() => {
    setTotalRecords(orders.length);
  }, [orders]);

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm) return;
    
    setDeleting(true);
    const result = await deleteOrder(deleteConfirm);
    setDeleting(false);

    if (result) {
      success('Order deleted successfully');
      setDeleteConfirm(null);
      fetchOrders();
    } else {
      showError('Failed to delete order');
    }
  };

  const statusOptions = Object.values(CommercialOrderStatus).map(status => ({
    label: status,
    value: status,
  }));

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Orders</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Commercial Orders</h1>
            <p className="text-gray-600">Manage and track commercial import/export orders</p>
          </div>
          <Link href="/dashboard/commercial/orders/new">
            <Button>New Order</Button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <TableFilters
        onSearch={(query) => updateFilter('search', query)}
        onFilterChange={(key, value) => updateFilter(key, value)}
        filters={[
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: statusOptions,
          },
        ]}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {/* Error */}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Table */}
      {orders.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">No orders found</p>
          <Link href="/dashboard/commercial/orders/new">
            <Button variant="primary">Create First Order</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Supplier</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expected Delivery</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{order.orderNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{order.supplierName}</td>
                    <td className="px-4 py-3 font-medium">${order.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(order.expectedDeliveryDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="blue" label={order.status} />
                    </td>
                    <td className="px-4 py-3 space-x-2 flex">
                      <Link href={`/dashboard/commercial/orders/${order.id}`}>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
                      </Link>
                      <Link href={`/dashboard/commercial/orders/${order.id}/edit`}>
                        <button className="text-green-600 hover:text-green-700 text-sm font-medium">Edit</button>
                      </Link>
                      <button
                        onClick={() => handleDeleteClick(order.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <TablePagination
            page={page}
            limit={limit}
            total={orders.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        </>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteConfirm}
        title="Delete Order"
        message="Are you sure you want to delete this order? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        isLoading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm(null)}
        variant="danger"
      />
    </div>
  );
}
