'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, Plus } from 'lucide-react';

export default function BankInstrumentsPage() {
  const instruments = [
    { label: 'Letter of Credit (LC)', href: '/dashboard/commercial/bank-instruments/lc', count: 5 },
    { label: 'Cash Against Documents (CAD)', href: '/dashboard/commercial/bank-instruments/cad', count: 3 },
    { label: 'Telegraphic Transfer (TT)', href: '/dashboard/commercial/bank-instruments/tt', count: 8 },
    { label: 'Foreign Currency (FCY)', href: '/dashboard/commercial/bank-instruments/fcy', count: 2 },
    { label: 'Bank Undertaking', href: '/dashboard/commercial/bank-instruments/undertaking', count: 4 },
    { label: 'Bank Import Permit', href: '/dashboard/commercial/bank-instruments/import-permit', count: 6 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Bank Instruments</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bank Instruments</h1>
            <p className="text-gray-600">Manage letters of credit, payment instruments, and guarantees</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {instruments.map((instrument, idx) => (
          <Link key={idx} href={instrument.href}>
            <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 hover:border-blue-500">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{instrument.label}</h3>
                <Badge variant="blue" label={instrument.count.toString()} />
              </div>
              <p className="text-sm text-gray-600">
                {instrument.count} record{instrument.count !== 1 ? 's' : ''}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">Total LC Value</p>
          <p className="text-2xl font-bold text-blue-600">$450,000</p>
        </div>
        <div className="bg-green-50 rounded-lg p-6 border border-green-200">
          <p className="text-sm text-gray-600 mb-1">Active Instruments</p>
          <p className="text-2xl font-bold text-green-600">28</p>
        </div>
        <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
          <p className="text-sm text-gray-600 mb-1">Pending Approvals</p>
          <p className="text-2xl font-bold text-orange-600">5</p>
        </div>
      </div>
    </div>
  );
}
