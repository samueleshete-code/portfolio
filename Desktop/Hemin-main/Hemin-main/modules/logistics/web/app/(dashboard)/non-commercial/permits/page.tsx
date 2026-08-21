/**
 * Non-Commercial Permits Page
 */

'use client';

import React, { useState } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { usePagination } from '@/hooks/use-pagination';
import { TableColumn } from '@/types/common';
import { formatDate } from '@/lib/utils';

const mockPermits = [
  {
    id: '1',
    permitNumber: 'PERM-2026-001',
    orderId: 'NC-2026-001',
    permitType: 'IMPORT',
    issuedDate: new Date('2026-08-17'),
    expiryDate: new Date('2027-08-17'),
    status: 'APPROVED',
  },
  {
    id: '2',
    permitNumber: 'PERM-2026-002',
    orderId: 'NC-2026-002',
    permitType: 'TRANSIT',
    issuedDate: new Date('2026-08-18'),
    expiryDate: new Date('2027-08-18'),
    status: 'APPROVED',
  },
];

export default function PermitsPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [permits] = useState(mockPermits);

  setTotalRecords(permits.length);

  const columns: TableColumn<any>[] = [
    { key: 'permitNumber', label: 'Permit #', sortable: true },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'permitType', label: 'Type', sortable: true },
    { key: 'issuedDate', label: 'Issued', render: (v) => formatDate(v) },
    { key: 'expiryDate', label: 'Expires', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Permits' }]} />
      <Header title="Import/Export Permits" subtitle="Manage regulatory permits" actions={<Button>New Permit</Button>} />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={permits} />
        {permits.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(permits.length / limit)}
            limit={limit}
            total={permits.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
