/**
 * Non-Commercial Proforma Page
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

const mockProformas = [
  {
    id: '1',
    proformaNumber: 'PROF-INV-2026-001',
    orderId: 'NC-2026-001',
    amount: 125000,
    currency: 'USD',
    issueDate: new Date('2026-08-16'),
    status: 'ISSUED',
  },
  {
    id: '2',
    proformaNumber: 'PROF-INV-2026-002',
    orderId: 'NC-2026-002',
    amount: 85000,
    currency: 'USD',
    issueDate: new Date('2026-08-17'),
    status: 'ACCEPTED',
  },
];

export default function ProformaPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [proformas] = useState(mockProformas);

  setTotalRecords(proformas.length);

  const columns: TableColumn<any>[] = [
    { key: 'proformaNumber', label: 'Invoice #', sortable: true },
    { key: 'orderId', label: 'Order ID', sortable: true },
    { key: 'amount', label: 'Amount', render: (v, r) => formatCurrency(v, r.currency) },
    { key: 'issueDate', label: 'Date', render: (v) => formatDate(v) },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Proforma' }]} />
      <Header title="Proforma Invoices" subtitle="Manage non-commercial proforma invoices" actions={<Button>New Invoice</Button>} />
      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={proformas} />
        {proformas.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(proformas.length / limit)}
            limit={limit}
            total={proformas.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
