/**
 * Non-Commercial Orders List Page
 */

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useNonCommercialOrders } from '@/hooks/use-non-commercial-orders';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { useToast } from '@/hooks/use-toast';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { TableFilters } from '@/components/tables/table-filters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmModal } from '@/components/modals/base-modal';
import { NonCommercialOrderNC, NonCommercialOrderStatus } from '@/types/logistics';
import { TableColumn } from '@/types/common';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function NonCommercialOrdersPage() {
  const { orders, loading, error, total, fetchOrders, deleteOrder } = useNonCommercialOrders();
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const { filters, searchQuery, updateFilter, updateSearch, clearFilters, hasActiveFilters } = useFilters();
  const { success, error: showError } = useToast();
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: string | null }>({
    isOpen: false,
    id: null,
  });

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

  const columns: TableColumn<NonCommercialOrderNC>[] = [
    {
      key: 'orderNumber',
      label: 'Order #',
      sortable: true,
      width: '120px',
    },
    {
      key: 'agreementNumber',
      label: 'Agreement',
      sortable: true,
    },
    {
      key: 'donorName',
      label: 'Donor',
      sortable: true,
    },
    {
      key: 'estimatedValue',
      label: 'Est. Value',
      sortable: true,
      render: (value, row) => formatCurrency(value as number, row.currency),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <Badge status={value as string} />,
    },
    {
      key: 'orderDate',
      label: 'Date',
      sortable: true,
      render: (value) => formatDate(value as Date),
    },
  ];

  const filterFields = [
    {
      key: 'status',
      label: 'Status',
      type: 'select' as const,
      options: Object.entries(NonCommercialOrderStatus).map(([key, value]) => ({
        value,
        label: key.replace(/_/g, ' '),
      })),
    },
    {
      key: 'donorId',
      label: 'Donor',
      type: 'text' as const,
      placeholder: 'Filter by donor',
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Orders' },
        ]}
      />

      <Header
        title="Non-Commercial Orders"
        subtitle="Manage donor-based orders and agreements"
        actions={
          <Link href="/dashboard/non-commercial/orders/new">
            <Button>New Order</Button>
          </Link>
        }
      />

      <div className="px-6 space-y-4">
        <TableFilters
          fields={filterFields}
          onFilter={updateFilter}
          onSearchChange={updateSearch}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <BaseTable<NonCommercialOrderNC>
          columns={columns}
          data={orders}
          loading={loading}
          error={error}
          emptyMessage="No non-commercial orders found"
          rowActions={(order) => (
            <>
              <Link href={`/dashboard/non-commercial/orders/${order.id}`}>
                <Button variant="outline" size="sm">
                  View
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

      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={handleConfirmDelete}
        title="Delete Order"
        message="Are you sure you want to delete this non-commercial order? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
      />
    </div>
  );
}
