/**
 * Donor Profiles Page
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BaseTable, TablePagination } from '@/components/tables/base-table';
import { usePagination } from '@/hooks/use-pagination';
import { TableColumn } from '@/types/common';

const mockProfiles = [
  {
    id: '1',
    profileCode: 'PROF-001',
    donorName: 'UN Foundation',
    contactPerson: 'John Doe',
    email: 'john@unfoundation.org',
    phone: '+1-212-555-0123',
    status: 'ACTIVE',
    lastUpdated: new Date('2026-08-20'),
  },
  {
    id: '2',
    profileCode: 'PROF-002',
    donorName: 'World Bank',
    contactPerson: 'Jane Smith',
    email: 'jane@worldbank.org',
    phone: '+1-202-555-0456',
    status: 'ACTIVE',
    lastUpdated: new Date('2026-08-19'),
  },
];

export default function DonorProfilesPage() {
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const [profiles] = useState(mockProfiles);

  setTotalRecords(profiles.length);

  const columns: TableColumn<any>[] = [
    { key: 'profileCode', label: 'Profile Code', sortable: true, width: '120px' },
    { key: 'donorName', label: 'Donor', sortable: true },
    { key: 'contactPerson', label: 'Contact Person', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics' },
          { label: 'Non-Commercial' },
          { label: 'Donor Profiles' },
        ]}
      />

      <Header
        title="Donor Profiles"
        subtitle="Manage detailed donor profile information"
        actions={<Button>New Profile</Button>}
      />

      <div className="px-6 space-y-4">
        <BaseTable columns={columns} data={profiles} rowActions={() => <Button size="sm">View</Button>} />
        {profiles.length > 0 && (
          <TablePagination
            page={page}
            totalPages={Math.ceil(profiles.length / limit)}
            limit={limit}
            total={profiles.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        )}
      </div>
    </div>
  );
}
