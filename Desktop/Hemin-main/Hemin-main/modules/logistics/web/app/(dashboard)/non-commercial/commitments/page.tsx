/**
 * Non-Commercial Commitments Page
 */

'use client';

import React, { useState } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { usePagination } from '@/hooks/use-pagination';
import { TableColumn } from '@/types/common';
import { formatDate, formatCurrency } from '@/lib/utils';

const mockCommitments = [
  {
    id: '1',
    commitmentNumber: 'COM-2026-001',
    amount: 500000,
    currency: 'USD',
    commitmentDate: new Date(),
    dueDate: new Date(),
    status: 'PENDING' as const,
    description: 'School supplies donation',
  },
];

export default function CommitmentsPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [commitments] = useState(mockCommitments);

  setTotalRecords(commitments.length);

  const columns: TableColumn<any>[] = [
    { key: 'commitmentNumber', label: 'Commitment #', sortable: true },
    { key: 'amount', label: 'Amount', render: (v, r) => formatCurrency(v, r.currency) },
    { key: 'commitmentDate', label: 'Date', render: (v) => formatDate(v) },
    { key: 'dueDate', label: 'Due Date', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
    { key: 'description', label: 'Description' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Commitments' }]} />
      <Header title="Donor Commitments" subtitle="Track donor commitments and fulfillment" actions={<Button>New Commitment</Button>} />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={commitments} />
        {commitments.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(commitments.length / limit)}
            limit={limit}
            total={commitments.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
