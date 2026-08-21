/**
 * Non-Commercial Donors Management Page
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { useDonors } from '@/hooks/use-donors';
import { usePagination } from '@/hooks/use-pagination';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { TableColumn } from '@/types/common';
import { DonorProfile } from '@/types/logistics';

const mockDonors = [
  {
    id: '1',
    donorCode: 'UN-001',
    name: 'United Nations Foundation',
    country: 'USA',
    category: 'INTERNATIONAL' as const,
    status: 'ACTIVE' as const,
    totalCommitments: 2500000,
    totalFulfilled: 2000000,
    rating: 4.8,
  },
  {
    id: '2',
    donorCode: 'WB-001',
    name: 'World Bank',
    country: 'USA',
    category: 'INTERNATIONAL' as const,
    status: 'ACTIVE' as const,
    totalCommitments: 5000000,
    totalFulfilled: 4500000,
    rating: 4.9,
  },
];

export default function DonorsPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [donors] = useState(mockDonors);

  setTotalRecords(donors.length);

  const columns: TableColumn<any>[] = [
    { key: 'donorCode', label: 'Donor Code', sortable: true, width: '100px' },
    { key: 'name', label: 'Donor Name', sortable: true },
    { key: 'country', label: 'Country', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
    {
      key: 'totalCommitments',
      label: 'Commitments',
      render: (v) => `$${(v as number).toLocaleString()}`,
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Donors' },
        ]}
      />

      <Header
        title="Donor Management"
        subtitle="Manage donors and donor partnerships"
        actions={<Button>New Donor</Button>}
      />

      <div className="px-6 space-y-4">
        <BaseTable<DonorProfile>
          columns={columns}
          data={donors}
          rowActions={(donor) => (
            <>
              <Link href={`/dashboard/non-commercial/donors/${donor.id}`}>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </Link>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </>
          )}
        />

        {donors.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(donors.length / limit)}
            limit={limit}
            total={donors.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
