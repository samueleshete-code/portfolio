/**
 * Non-Commercial Inspection Page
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

const mockInspections = [
  {
    id: '1',
    inspectionNumber: 'INS-2026-001',
    orderId: 'NC-2026-001',
    inspectionDate: new Date(),
    inspector: 'John Smith',
    status: 'COMPLETED' as const,
    passedItems: 95,
    failedItems: 5,
  },
  {
    id: '2',
    inspectionNumber: 'INS-2026-002',
    orderId: 'NC-2026-002',
    inspectionDate: new Date(),
    inspector: 'Jane Doe',
    status: 'IN_PROGRESS' as const,
    passedItems: 45,
    failedItems: 0,
  },
];

export default function InspectionPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [inspections] = useState(mockInspections);

  setTotalRecords(inspections.length);

  const columns: TableColumn<any>[] = [
    { key: 'inspectionNumber', label: 'Inspection #', sortable: true, width: '120px' },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'inspector', label: 'Inspector', sortable: true },
    { key: 'inspectionDate', label: 'Date', render: (v) => formatDate(v) },
    {
      key: 'status',
      label: 'Status',
      render: (v) => <Badge status={v} />,
    },
    {
      key: 'passedItems',
      label: 'Passed/Failed',
      render: (v, row) => `${v} / ${row.failedItems}`,
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics' },
          { label: 'Non-Commercial' },
          { label: 'Inspection' },
        ]}
      />

      <Header
        title="Goods Inspection"
        subtitle="Track and manage goods inspection activities"
        actions={<Button>New Inspection</Button>}
      />

      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={inspections} />
        {inspections.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(inspections.length / limit)}
            limit={limit}
            total={inspections.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
