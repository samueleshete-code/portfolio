'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Role } from '@/types/logistics';
import { ChevronRight, Plus, Eye, Edit } from 'lucide-react';

const mockRoles: Role[] = [
  { id: '1', roleCode: 'ADMIN', name: 'Administrator', description: 'Full system access', permissions: [], status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', roleCode: 'MANAGER', name: 'Order Manager', description: 'Manage orders and logistics', permissions: [], status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
  { id: '3', roleCode: 'USER', name: 'Regular User', description: 'View and manage own orders', permissions: [], status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
];

export default function RolesPage() {
  const [roles] = useState<Role[]>(mockRoles);
  const { page, limit, goToPage, changeLimit } = usePagination();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Roles</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">User Roles</h1>
            <p className="text-gray-600">Manage role-based access control</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Role
          </Button>
        </div>
      </div>

      {roles.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No roles yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role Code</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Permissions</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {roles.map(r => (
                  <tr key={r.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{r.roleCode}</td>
                    <td className="px-4 py-3 text-gray-900">{r.name}</td>
                    <td className="px-4 py-3 text-gray-600">{r.description}</td>
                    <td className="px-4 py-3 text-gray-600">{r.permissions.length} permissions</td>
                    <td className="px-4 py-3"><Badge variant="green" label={r.status} /></td>
                    <td className="px-4 py-3 flex gap-2">
                      <button className="text-blue-600"><Eye className="w-4 h-4" /></button>
                      <button className="text-green-600"><Edit className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={roles.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
