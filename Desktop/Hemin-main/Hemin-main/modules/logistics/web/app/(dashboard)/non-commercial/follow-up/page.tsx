/**
 * Non-Commercial Follow-up Page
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

const mockFollowUps = [
  {
    id: '1',
    followUpNumber: 'FUP-2026-001',
    orderId: 'NC-2026-001',
    status: 'OPEN' as const,
    priority: 'HIGH' as const,
    dueDate: new Date(),
    description: 'Follow up on delivery status',
  },
];

export default function FollowUpPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [followUps] = useState(mockFollowUps);

  setTotalRecords(followUps.length);

  const columns: TableColumn<any>[] = [
    { key: 'followUpNumber', label: 'Follow-up #', sortable: true },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'priority', label: 'Priority', render: (v) => <Badge status={`priority-${v.toLowerCase()}`} label={v} /> },
    { key: 'dueDate', label: 'Due Date', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
    { key: 'description', label: 'Description' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Follow-up' }]} />
      <Header title="Follow-up Tracking" subtitle="Track follow-ups and action items" actions={<Button>New Follow-up</Button>} />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={followUps} />
        {followUps.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(followUps.length / limit)}
            limit={limit}
            total={followUps.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
