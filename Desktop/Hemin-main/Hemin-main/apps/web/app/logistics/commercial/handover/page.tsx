'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Handover } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockHandovers: Handover[] = [
  { id: '1', handoverNumber: 'HO-001', shipmentId: '1', handoverDate: new Date('2026-09-05'), handoverFrom: 'Global Logistics', handoverTo: 'Warehouse', location: 'Cairo Port', status: 'COMPLETED', receivedBy: 'ahmed.hassan', notes: 'All items received in good condition', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', handoverNumber: 'HO-002', shipmentId: '2', handoverDate: new Date('2026-08-24'), handoverFrom: 'Express Cargo', handoverTo: 'Distribution', location: 'Alexandria', status: 'PENDING', receivedBy: '', notes: '', createdAt: new Date(), updatedAt: new Date() },
];

export default function HandoverPage() {
  const [handovers] = useState<Handover[]>(mockHandovers);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      COMPLETED: 'green',
      FAILED: 'red',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Goods Handover</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Goods Handover</h1>
            <p className="text-gray-600">Track goods receipt and handover</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Handover
          </Button>
        </div>
      </div>

      {handovers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No handover records yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Handover #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">From</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">To</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {handovers.map(h => (
                  <tr key={h.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{h.handoverNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{h.handoverFrom}</td>
                    <td className="px-4 py-3 text-gray-600">{h.handoverTo}</td>
                    <td className="px-4 py-3 text-gray-600">{h.location}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(h.handoverDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(h.status)} label={h.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={handovers.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
