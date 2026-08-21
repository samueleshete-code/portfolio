/**
 * Orders list page with table, filtering, and pagination
 */

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useOrders } from '@/hooks/use-orders';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { useToast } from '@/hooks/use-toast';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { TableFilters } from '@/components/tables/table-filters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ConfirmModal } from '@/components/modals/base-modal';
import { Order, OrderStatus } from '@/types/logistics';
import { TableColumn } from '@/types/common';
import { formatDate, formatCurrency } from '@/lib/utils';
import { CURRENCIES } from '@/lib/constants';

export default function OrdersListPage() {
  const { orders, loading, error, total, fetchOrders, deleteOrder } = useOrders();
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const { filters, searchQuery, updateFilter, updateSearch, clearFilters, hasActiveFilters } = useFilters();
  const { success, error: showError } = useToast();
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: string | null }>({
    isOpen: false,
    id: null,
  });

  // Fetch orders on mount and when filters/pagination change
  useEffect(() => {
    fetchOrders();
    setTotalRecords(total);
  }, [page, limit, filters, searchQuery]);

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm({ isOpen: true, id });
  };

  const handleConfirmDelete = async () => {
    if (deleteConfirm.id) {
      const result = await deleteOrder(deleteConfirm.id);
      if (result) {
        success('Order deleted successfully');
      } else {
        showError('Failed to delete order');
      }
      setDeleteConfirm({ isOpen: false, id: null });
    }
  };

  // Define table columns
  const columns: TableColumn<Order>[] = [
    {
      key: 'orderNumber',
      label: 'Order #',
      sortable: true,
      width: '120px',
    },
    {
      key: 'supplierName',
      label: 'Supplier',
      sortable: true,
    },
    {
      key: 'totalAmount',
      label: 'Amount',
      sortable: true,
      render: (value, row) => formatCurrency(value as number, row.currency),
    },
    {
      key: 'orderDate',
      label: 'Order Date',
      sortable: true,
      render: (value) => formatDate(value as Date),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <Badge status={value as string} />,
    },
  ];

  const filterFields = [
    {
      key: 'status',
      label: 'Status',
      type: 'select' as const,
      options: Object.entries(OrderStatus).map(([key, value]) => ({
        value: value,
        label: key.replace(/_/g, ' '),
      })),
    },
    {
      key: 'currency',
      label: 'Currency',
      type: 'select' as const,
      options: CURRENCIES,
    },
    {
      key: 'dateFrom',
      label: 'From Date',
      type: 'date' as const,
    },
    {
      key: 'dateTo',
      label: 'To Date',
      type: 'date' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Orders' },
        ]}
      />

      <Header
        title="Orders"
        subtitle="Manage your logistics orders"
        actions={
          <Link href="/dashboard/orders/new">
            <Button>Create Order</Button>
          </Link>
        }
      />

      <div className="px-6 space-y-4">
        {/* Filters */}
        <TableFilters
          fields={filterFields}
          onFilter={updateFilter}
          onSearchChange={updateSearch}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Table */}
        <BaseTable<Order>
          columns={columns}
          data={orders}
          loading={loading}
          error={error}
          emptyMessage="No orders found"
          rowActions={(order) => (
            <>
              <Link href={`/dashboard/orders/${order.id}`}>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </Link>
              <Link href={`/dashboard/orders/${order.id}/edit`}>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </Link>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDeleteClick(order.id)}
              >
                Delete
              </Button>
            </>
          )}
        />

        {/* Pagination */}
        {!loading && orders.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(total / limit)}
            limit={limit}
            total={total}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={handleConfirmDelete}
        title="Delete Order"
        message="Are you sure you want to delete this order? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
      />
    </div>
  );
}
