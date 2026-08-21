'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronRight, FileText, Download, Eye } from 'lucide-react';

const reports = [
  { id: '1', name: 'Orders Summary', type: 'ORDERS', generatedDate: new Date('2026-08-20'), rows: 145, format: 'PDF' },
  { id: '2', name: 'Payments Report', type: 'PAYMENTS', generatedDate: new Date('2026-08-19'), rows: 89, format: 'EXCEL' },
  { id: '3', name: 'Customs Clearance', type: 'CUSTOMS', generatedDate: new Date('2026-08-18'), rows: 34, format: 'PDF' },
  { id: '4', name: 'Shipment Status', type: 'INVENTORY', generatedDate: new Date('2026-08-17'), rows: 56, format: 'CSV' },
  { id: '5', name: 'Supplier Performance', type: 'PERFORMANCE', generatedDate: new Date('2026-08-16'), rows: 23, format: 'EXCEL' },
  { id: '6', name: 'Exception Log', type: 'EXCEPTION', generatedDate: new Date('2026-08-15'), rows: 12, format: 'PDF' },
];

export default function ReportsPage() {
  const stats = [
    { label: 'Total Orders', value: 156 },
    { label: 'Total Revenue', value: '$2.5M' },
    { label: 'Pending Shipments', value: 23 },
    { label: 'On-Time Delivery', value: '94.5%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Reports</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
        <p className="text-gray-600">Generate and view business reports</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Report Templates */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Report Templates</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Orders Summary', icon: '📋' },
            { label: 'Payments Analysis', icon: '💳' },
            { label: 'Customs Clearance', icon: '📦' },
            { label: 'Shipment Performance', icon: '✈️' },
            { label: 'Supplier Ratings', icon: '⭐' },
            { label: 'Exception Analysis', icon: '⚠️' },
          ].map((template, idx) => (
            <button
              key={idx}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{template.icon}</span>
                <span className="font-medium text-gray-900">{template.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Generated Reports */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Report Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Generated</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rows</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Format</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(report => (
                <tr key={report.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-600" />
                    {report.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{report.type}</td>
                  <td className="px-4 py-3 text-gray-600">{new Date(report.generatedDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{report.rows}</td>
                  <td className="px-4 py-3 text-gray-600">{report.format}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-700">
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
