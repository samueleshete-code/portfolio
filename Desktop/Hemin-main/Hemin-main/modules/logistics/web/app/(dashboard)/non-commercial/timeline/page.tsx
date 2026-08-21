/**
 * Non-Commercial Timeline Page
 */

'use client';

import React, { useState } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

const mockTimelines = [
  {
    id: '1',
    orderId: 'NC-2026-001',
    eventType: 'ORDER_CREATED',
    eventDate: new Date('2026-08-15'),
    status: 'COMPLETED',
    description: 'Order created and submitted',
  },
  {
    id: '2',
    orderId: 'NC-2026-001',
    eventType: 'APPROVED',
    eventDate: new Date('2026-08-16'),
    status: 'COMPLETED',
    description: 'Order approved by reviewer',
  },
  {
    id: '3',
    orderId: 'NC-2026-001',
    eventType: 'INSPECTION_STARTED',
    eventDate: new Date('2026-08-17'),
    status: 'IN_PROGRESS',
    description: 'Goods inspection started',
  },
];

export default function TimelinePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Timeline' }]} />
      <Header title="Order Timeline" subtitle="View order processing timeline" />
      <div className="px-6">
        <div className="space-y-4">
          {mockTimelines.map((timeline, index) => (
            <div key={timeline.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-hemin-500 rounded-full border-4 border-white" />
                {index < mockTimelines.length - 1 && (
                  <div className="w-1 h-16 bg-gray-200" />
                )}
              </div>

              {/* Content */}
              <div className="pb-4 flex-1">
                <div className="bg-white rounded-lg shadow-sm p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{timeline.eventType.replace(/_/g, ' ')}</h4>
                    <Badge status={timeline.status.toLowerCase()} />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{timeline.description}</p>
                  <p className="text-xs text-gray-500">{formatDate(timeline.eventDate)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
