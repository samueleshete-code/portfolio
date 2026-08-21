/**
 * Non-Commercial Exceptions Page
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

const mockExceptions = [
  {
    id: '1',
    exceptionNumber: 'EXC-2026-001',
    orderId: 'NC-2026-001',
    exceptionType: 'DELAY',
    severity: 'HIGH' as const,
    status: 'OPEN' as const,
    description: 'Delivery delayed by 5 days',
    createdAt: new Date(),
  },
  {
    id: '2',
    exceptionNumber: 'EXC-2026-002',
    orderId: 'NC-2026-002',
    exceptionType: 'QUALITY_ISSUE',
    severity: 'CRITICAL' as const,
    status: 'INVESTIGATING' as const,
    description: 'Damaged goods in shipment',
    createdAt: new Date(),
  },
];

export default function ExceptionsPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [exceptions] = useState(mockExceptions);

  setTotalRecords(exceptions.length);

  const columns: TableColumn<any>[] = [
    { key: 'exceptionNumber', label: 'Exception #', sortable: true },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'exceptionType', label: 'Type', sortable: true },
    { key: 'severity', label: 'Severity', render: (v) => <Badge status={v.toLowerCase()} label={v} /> },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
    { key: 'description', label: 'Description' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Exceptions' }]} />
      <Header title="Exceptions" subtitle="Track and manage order exceptions and issues" />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={exceptions} rowActions={() => <Button size="sm">Resolve</Button>} />
        {exceptions.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(exceptions.length / limit)}
            limit={limit}
            total={exceptions.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
