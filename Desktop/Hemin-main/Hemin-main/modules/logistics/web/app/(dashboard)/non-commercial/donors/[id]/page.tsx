/**
 * Donor Profile Detail Page
 */

'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KPIGrid, KPICard } from '@/components/cards/kpi-card';
import { formatDate } from '@/lib/utils';

const mockDonor = {
  id: '1',
  donorCode: 'UN-001',
  name: 'United Nations Foundation',
  email: 'contact@unfoundation.org',
  phone: '+1-212-555-0123',
  country: 'USA',
  website: 'www.unfoundation.org',
  category: 'INTERNATIONAL',
  status: 'ACTIVE',
  totalCommitments: 2500000,
  totalFulfilled: 2000000,
  rating: 4.8,
  notes: 'Primary partner for humanitarian operations',
  createdAt: new Date('2025-01-15'),
};

export default function DonorDetailPage() {
  const params = useParams();
  const [donor] = useState(mockDonor);

  const fulfillmentRate = ((donor.totalFulfilled / donor.totalCommitments) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial', href: '/dashboard/non-commercial' },
          { label: 'Donors', href: '/dashboard/non-commercial/donors' },
          { label: donor.name },
        ]}
      />

      <Header
        title={donor.name}
        subtitle={donor.category}
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Edit</Button>
            <Button variant="danger">Suspend</Button>
          </div>
        }
      />

      <div className="px-6 space-y-6">
        {/* Status & Rating */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-2">Status</p>
            <Badge status={donor.status} />
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-2">Rating</p>
            <p className="text-2xl font-bold text-yellow-500">★ {donor.rating}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-600 mb-2">Fulfillment Rate</p>
            <p className="text-2xl font-bold text-hemin-600">{fulfillmentRate}%</p>
          </div>
        </div>

        {/* Commitments Overview */}
        <KPIGrid>
          <KPICard
            title="Total Commitments"
            value={`$${(donor.totalCommitments / 1000000).toFixed(1)}M`}
            color="hemin"
          />
          <KPICard
            title="Fulfilled"
            value={`$${(donor.totalFulfilled / 1000000).toFixed(1)}M`}
            color="green"
            trend="up"
            trendValue={`${fulfillmentRate}%`}
          />
          <KPICard
            title="Outstanding"
            value={`$${((donor.totalCommitments - donor.totalFulfilled) / 1000000).toFixed(1)}M`}
            color="yellow"
          />
          <KPICard
            title="Donor Code"
            value={donor.donorCode}
            color="blue"
          />
        </KPIGrid>

        {/* Donor Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Donor Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <p className="font-medium text-gray-900">{donor.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Phone</p>
              <p className="font-medium text-gray-900">{donor.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Country</p>
              <p className="font-medium text-gray-900">{donor.country}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Website</p>
              <a href={`https://${donor.website}`} target="_blank" rel="noopener noreferrer" className="font-medium text-hemin-600 hover:text-hemin-700">
                {donor.website}
              </a>
            </div>
          </div>
        </div>

        {/* Notes */}
        {donor.notes && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes</h3>
            <p className="text-gray-700">{donor.notes}</p>
          </div>
        )}

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>Last order received</span>
              <span className="text-sm text-gray-600">3 days ago</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>Last agreement updated</span>
              <span className="text-sm text-gray-600">7 days ago</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>Last commitment fulfilled</span>
              <span className="text-sm text-gray-600">15 days ago</span>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Related</h3>
          <div className="flex flex-wrap gap-2">
            <Link href={`/dashboard/non-commercial/agreements?donorId=${donor.id}`}>
              <Button variant="outline">View Agreements</Button>
            </Link>
            <Link href={`/dashboard/non-commercial/orders?donorId=${donor.id}`}>
              <Button variant="outline">View Orders</Button>
            </Link>
            <Link href={`/dashboard/non-commercial/commitments?donorId=${donor.id}`}>
              <Button variant="outline">View Commitments</Button>
            </Link>
          </div>
        </div>

        {/* Metadata */}
        <div className="bg-gray-50 rounded-lg p-6 text-sm text-gray-600">
          <p>Member Since: {formatDate(donor.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}
