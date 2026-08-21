/**
 * Non-Commercial Acceptance Page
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

const mockAcceptances = [
  {
    id: '1',
    acceptanceNumber: 'ACC-2026-001',
    orderId: 'NC-2026-001',
    acceptanceDate: new Date(),
    acceptedBy: 'Admin User',
    status: 'ACCEPTED' as const,
    acceptedQuantity: 500,
    rejectedQuantity: 0,
  },
];

export default function AcceptancePage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [acceptances] = useState(mockAcceptances);

  setTotalRecords(acceptances.length);

  const columns: TableColumn<any>[] = [
    { key: 'acceptanceNumber', label: 'Acceptance #', sortable: true },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'acceptedBy', label: 'Accepted By', sortable: true },
    { key: 'acceptanceDate', label: 'Date', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
    { key: 'acceptedQuantity', label: 'Accepted/Rejected', render: (v, r) => `${v} / ${r.rejectedQuantity}` },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Acceptance' }]} />
      <Header title="Goods Acceptance" subtitle="Manage goods acceptance and final delivery" actions={<Button>New Acceptance</Button>} />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={acceptances} />
        {acceptances.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(acceptances.length / limit)}
            limit={limit}
            total={acceptances.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
