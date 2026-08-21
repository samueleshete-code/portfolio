/**
 * Non-Commercial Agreements Page
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { usePagination } from '@/hooks/use-pagination';
import { useToast } from '@/hooks/use-toast';
import { TableColumn } from '@/types/common';
import { formatDate, formatCurrency } from '@/lib/utils';

// Mock data - replace with actual hook
const mockAgreements = [
  {
    id: '1',
    agreementNumber: 'AG-2026-001',
    donorName: 'UN Foundation',
    startDate: new Date('2026-01-01'),
    endDate: new Date('2026-12-31'),
    totalCommitment: 500000,
    currency: 'USD',
    status: 'ACTIVE' as const,
  },
  {
    id: '2',
    agreementNumber: 'AG-2026-002',
    donorName: 'World Bank',
    startDate: new Date('2026-02-01'),
    endDate: new Date('2027-01-31'),
    totalCommitment: 750000,
    currency: 'USD',
    status: 'ACTIVE' as const,
  },
  {
    id: '3',
    agreementNumber: 'AG-2025-001',
    donorName: 'UNICEF',
    startDate: new Date('2025-06-01'),
    endDate: new Date('2026-05-31'),
    totalCommitment: 300000,
    currency: 'USD',
    status: 'EXPIRED' as const,
  },
];

export default function AgreementsPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const { success } = useToast();
  const [agreements] = useState(mockAgreements);

  setTotalRecords(agreements.length);

  const columns: TableColumn<any>[] = [
    {
      key: 'agreementNumber',
      label: 'Agreement #',
      sortable: true,
      width: '120px',
    },
    {
      key: 'donorName',
      label: 'Donor',
      sortable: true,
    },
    {
      key: 'startDate',
      label: 'Start Date',
      sortable: true,
      render: (value) => formatDate(value as Date),
    },
    {
      key: 'endDate',
      label: 'End Date',
      sortable: true,
      render: (value) => formatDate(value as Date),
    },
    {
      key: 'totalCommitment',
      label: 'Total Commitment',
      sortable: true,
      render: (value, row) => formatCurrency(value as number, row.currency),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <Badge status={value as string} />,
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Agreements' },
        ]}
      />

      <Header
        title="Donor Agreements"
        subtitle="Manage agreements with donors and partners"
        actions={<Button>New Agreement</Button>}
      />

      <div className="px-6 space-y-4">
        <BaseTable
          columns={columns}
          data={agreements}
          emptyMessage="No agreements found"
          rowActions={(agreement) => (
            <>
              <Button variant="outline" size="sm">
                View
              </Button>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </>
          )}
        />

        {agreements.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(agreements.length / limit)}
            limit={limit}
            total={agreements.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
