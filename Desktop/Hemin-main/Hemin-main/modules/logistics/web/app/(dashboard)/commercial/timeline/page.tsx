'use client';

import { useState } from 'react';
import { CommercialTimeline } from '@/types/logistics';
import { ChevronRight } from 'lucide-react';

const mockTimeline: CommercialTimeline[] = [
  { id: '1', orderId: 'ORD-001', eventType: 'ORDER_CREATED', eventDate: new Date('2026-08-15T10:00:00'), description: 'Order created', status: 'COMPLETED', details: 'Order placed by John Doe', createdBy: 'john.doe', createdAt: new Date('2026-08-15T10:00:00') },
  { id: '2', orderId: 'ORD-001', eventType: 'PAYMENT_RECEIVED', eventDate: new Date('2026-08-15T14:00:00'), description: 'Payment received', status: 'COMPLETED', details: '$150,000 USD received', createdBy: 'system', createdAt: new Date('2026-08-15T14:00:00') },
  { id: '3', orderId: 'ORD-001', eventType: 'CUSTOMS_CLEARED', eventDate: new Date('2026-08-16T09:00:00'), description: 'Customs clearance completed', status: 'COMPLETED', details: 'All items cleared', createdBy: 'customs', createdAt: new Date('2026-08-16T09:00:00') },
  { id: '4', orderId: 'ORD-001', eventType: 'SHIPMENT_DISPATCHED', eventDate: new Date('2026-08-17T08:00:00'), description: 'Shipment dispatched', status: 'COMPLETED', details: 'Container #SHP-001 departed', createdBy: 'logistics', createdAt: new Date('2026-08-17T08:00:00') },
  { id: '5', orderId: 'ORD-001', eventType: 'IN_TRANSIT', eventDate: new Date('2026-08-20T00:00:00'), description: 'Shipment in transit', status: 'CURRENT', details: 'Currently at sea', createdBy: 'system', createdAt: new Date('2026-08-20T00:00:00') },
];

const getEventColor = (eventType: string) => {
  const colors: Record<string, { bg: string; border: string; dot: string }> = {
    ORDER_CREATED: { bg: 'bg-blue-50', border: 'border-blue-200', dot: 'bg-blue-500' },
    PAYMENT_RECEIVED: { bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500' },
    CUSTOMS_CLEARED: { bg: 'bg-yellow-50', border: 'border-yellow-200', dot: 'bg-yellow-500' },
    SHIPMENT_DISPATCHED: { bg: 'bg-purple-50', border: 'border-purple-200', dot: 'bg-purple-500' },
    IN_TRANSIT: { bg: 'bg-indigo-50', border: 'border-indigo-200', dot: 'bg-indigo-500' },
    DELIVERED: { bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500' },
  };
  return colors[eventType] || { bg: 'bg-gray-50', border: 'border-gray-200', dot: 'bg-gray-500' };
};

export default function TimelinePage() {
  const [timeline] = useState<CommercialTimeline[]>(mockTimeline);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Timeline</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Timeline</h1>
        <p className="text-gray-600">View order lifecycle and key milestones</p>
      </div>

      {timeline.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No events yet</p></div>
      ) : (
        <div className="space-y-4">
          {timeline.map((event, idx) => {
            const colors = getEventColor(event.eventType);
            return (
              <div key={event.id} className={`${colors.bg} border-2 ${colors.border} rounded-lg p-6 relative`}>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${colors.dot} mt-1`}></div>
                    {idx < timeline.length - 1 && <div className={`w-0.5 h-16 ${colors.dot.replace('500', '200')} mt-2`}></div>}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{event.description}</h3>
                        <p className="text-sm text-gray-600">{event.eventType.replace(/_/g, ' ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{new Date(event.eventDate).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-600">{new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{event.details}</p>
                    <p className="text-xs text-gray-600">By {event.createdBy}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
