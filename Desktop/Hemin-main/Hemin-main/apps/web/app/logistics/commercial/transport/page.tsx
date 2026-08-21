'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Transport } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockTransport: Transport[] = [
  { id: '1', transportNumber: 'TRP-001', shipmentId: '1', carrier: 'Global Logistics', transportMode: 'SEA', departureDate: new Date('2026-08-17'), arrivalDate: new Date('2026-09-05'), origin: 'Shanghai', destination: 'Cairo', weight: 5000, volume: 50, status: 'DELIVERED', trackingNumber: 'TRK-001', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', transportNumber: 'TRP-002', shipmentId: '2', carrier: 'Express Cargo', transportMode: 'AIR', departureDate: new Date('2026-08-20'), arrivalDate: new Date('2026-08-24'), origin: 'Hong Kong', destination: 'Alexandria', weight: 3000, volume: 30, status: 'IN_TRANSIT', trackingNumber: 'TRK-002', createdAt: new Date(), updatedAt: new Date() },
];

export default function TransportPage() {
  const [transport] = useState<Transport[]>(mockTransport);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      IN_TRANSIT: 'blue',
      DELIVERED: 'green',
      DELAYED: 'orange',
      CANCELLED: 'red',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Transport & Delivery</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Transport & Delivery</h1>
            <p className="text-gray-600">Manage transportation and delivery logistics</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Transport
          </Button>
        </div>
      </div>

      {transport.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No transport records yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Transport #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Mode</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Route</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Departure</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Arrival</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {transport.map(t => (
                  <tr key={t.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{t.transportNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{t.transportMode}</td>
                    <td className="px-4 py-3 text-gray-600">{t.origin} → {t.destination}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(t.departureDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(t.arrivalDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(t.status)} label={t.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={transport.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
