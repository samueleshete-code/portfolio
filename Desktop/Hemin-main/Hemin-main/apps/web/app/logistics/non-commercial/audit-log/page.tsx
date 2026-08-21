/**
 * Non-Commercial Audit Log Page
 */

'use client';

import React, { useState } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { usePagination } from '@/hooks/use-pagination';
import { TableColumn } from '@/types/common';
import { formatDate } from '@/lib/utils';

const mockAuditLogs = [
  {
    id: '1',
    action: 'ORDER_CREATED',
    userName: 'John Doe',
    entityType: 'Order',
    entityId: 'NC-2026-001',
    timestamp: new Date(),
    details: 'Non-commercial order created',
  },
  {
    id: '2',
    action: 'APPROVED',
    userName: 'Jane Smith',
    entityType: 'Order',
    entityId: 'NC-2026-001',
    timestamp: new Date(),
    details: 'Order approved for processing',
  },
  {
    id: '3',
    action: 'INSPECTION_STARTED',
    userName: 'Mike Johnson',
    entityType: 'Order',
    entityId: 'NC-2026-001',
    timestamp: new Date(),
    details: 'Inspection initiated',
  },
];

export default function AuditLogPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [logs] = useState(mockAuditLogs);

  setTotalRecords(logs.length);

  const columns: TableColumn<any>[] = [
    { key: 'action', label: 'Action', sortable: true, width: '120px' },
    { key: 'userName', label: 'User', sortable: true },
    { key: 'entityType', label: 'Entity Type', sortable: true },
    { key: 'entityId', label: 'Entity ID', sortable: true },
    { key: 'timestamp', label: 'Time', render: (v) => formatDate(v) },
    { key: 'details', label: 'Details' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Audit Log' }]} />
      <Header title="Audit Log" subtitle="View system activity and changes" />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={logs} />
        {logs.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(logs.length / limit)}
            limit={limit}
            total={logs.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
