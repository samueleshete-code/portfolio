'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Shipment } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockShipments: Shipment[] = [
  { id: '1', shipmentNumber: 'SHP-001', orderId: '1', shipmentDate: new Date('2026-08-17'), estimatedDeliveryDate: new Date('2026-09-15'), carrier: 'Global Logistics', trackingNumber: 'TRK-001', status: 'DELIVERED', origin: 'Shanghai', destination: 'Cairo', weight: 5000, volume: 50, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', shipmentNumber: 'SHP-002', orderId: '2', shipmentDate: new Date('2026-08-20'), estimatedDeliveryDate: new Date('2026-09-20'), carrier: 'Express Cargo', trackingNumber: 'TRK-002', status: 'IN_TRANSIT', origin: 'Hong Kong', destination: 'Alexandria', weight: 3000, volume: 30, createdAt: new Date(), updatedAt: new Date() },
];

export default function ShipmentsPage() {
  const [shipments] = useState<Shipment[]>(mockShipments);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      IN_TRANSIT: 'blue',
      DELIVERED: 'green',
      DELAYED: 'orange',
      LOST: 'red',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Shipments</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Shipments Tracking</h1>
            <p className="text-gray-600">Track and manage shipments</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Shipment
          </Button>
        </div>
      </div>

      {shipments.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No shipments yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Shipment #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tracking #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Route</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expected Delivery</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {shipments.map(s => (
                  <tr key={s.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{s.shipmentNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{s.trackingNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{s.origin} → {s.destination}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(s.estimatedDeliveryDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(s.status)} label={s.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={shipments.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
