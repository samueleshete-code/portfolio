'use client';

import { useState, useCallback } from 'react';
import { CommercialOrder } from '@/types/logistics';

// Mock data
const mockCommercialOrders: CommercialOrder[] = [
  {
    id: '1',
    orderNumber: 'ORD-COM-001',
    supplierId: 'SUP-001',
    supplierName: 'Global Traders Inc',
    orderDate: new Date('2026-08-15'),
    expectedDeliveryDate: new Date('2026-09-15'),
    totalAmount: 150000,
    currency: 'USD',
    description: 'Electronics and computer equipment',
    status: 'SHIPPED',
    items: [
      { id: '1', orderId: '1', description: 'Laptops', hsCode: '8471.30', quantity: 50, unit: 'pieces', unitPrice: 1500, totalPrice: 75000, dutyRate: 5 },
      { id: '2', orderId: '1', description: 'Monitors', hsCode: '8528.72', quantity: 100, unit: 'pieces', unitPrice: 750, totalPrice: 75000, dutyRate: 5 },
    ],
    paymentTerms: 'NET 30',
    incoterms: 'FOB',
    createdAt: new Date('2026-08-10'),
    updatedAt: new Date('2026-08-15'),
    createdBy: 'john.doe',
    updatedBy: 'john.doe',
  },
  {
    id: '2',
    orderNumber: 'ORD-COM-002',
    supplierId: 'SUP-002',
    supplierName: 'Tech Solutions Ltd',
    orderDate: new Date('2026-08-18'),
    expectedDeliveryDate: new Date('2026-09-20'),
    totalAmount: 85000,
    currency: 'USD',
    description: 'Networking equipment and accessories',
    status: 'PROCESSING',
    items: [
      { id: '3', orderId: '2', description: 'Network Switches', hsCode: '8517.62', quantity: 30, unit: 'pieces', unitPrice: 2000, totalPrice: 60000, dutyRate: 8 },
      { id: '4', orderId: '2', description: 'Network Cables', hsCode: '8544.30', quantity: 500, unit: 'meters', unitPrice: 0.5, totalPrice: 25000, dutyRate: 5 },
    ],
    paymentTerms: 'NET 45',
    incoterms: 'CIF',
    createdAt: new Date('2026-08-12'),
    updatedAt: new Date('2026-08-18'),
    createdBy: 'jane.smith',
    updatedBy: 'jane.smith',
  },
  {
    id: '3',
    orderNumber: 'ORD-COM-003',
    supplierId: 'SUP-001',
    supplierName: 'Global Traders Inc',
    orderDate: new Date('2026-08-20'),
    expectedDeliveryDate: new Date('2026-10-01'),
    totalAmount: 200000,
    currency: 'USD',
    description: 'Office furniture and equipment',
    status: 'CONFIRMED',
    items: [
      { id: '5', orderId: '3', description: 'Office Chairs', hsCode: '9401.20', quantity: 200, unit: 'pieces', unitPrice: 500, totalPrice: 100000, dutyRate: 10 },
      { id: '6', orderId: '3', description: 'Desks', hsCode: '9403.10', quantity: 100, unit: 'pieces', unitPrice: 1000, totalPrice: 100000, dutyRate: 10 },
    ],
    paymentTerms: 'NET 60',
    incoterms: 'FOB',
    createdAt: new Date('2026-08-18'),
    updatedAt: new Date('2026-08-20'),
    createdBy: 'mark.johnson',
    updatedBy: 'mark.johnson',
  },
  {
    id: '4',
    orderNumber: 'ORD-COM-004',
    supplierId: 'SUP-003',
    supplierName: 'Industrial Supply Co',
    orderDate: new Date('2026-08-22'),
    expectedDeliveryDate: new Date('2026-09-25'),
    totalAmount: 125000,
    currency: 'USD',
    description: 'Raw materials for manufacturing',
    status: 'IN_TRANSIT',
    items: [
      { id: '7', orderId: '4', description: 'Steel Sheets', hsCode: '7208.40', quantity: 5000, unit: 'kg', unitPrice: 15, totalPrice: 75000, dutyRate: 3 },
      { id: '8', orderId: '4', description: 'Aluminum Bars', hsCode: '7601.10', quantity: 3000, unit: 'kg', unitPrice: 16.67, totalPrice: 50000, dutyRate: 3 },
    ],
    paymentTerms: 'NET 30',
    incoterms: 'CIF',
    createdAt: new Date('2026-08-19'),
    updatedAt: new Date('2026-08-22'),
    createdBy: 'sarah.williams',
    updatedBy: 'sarah.williams',
  },
];

export interface UseCommercialOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useCommercialOrders({ page = 1, limit = 10, status }: UseCommercialOrdersParams = {}) {
  const [orders, setOrders] = useState<CommercialOrder[]>(mockCommercialOrders);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(mockCommercialOrders.length);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let filtered = [...mockCommercialOrders];
      if (status) {
        filtered = filtered.filter(o => o.status === status);
      }

      setTotal(filtered.length);
      const startIdx = (page - 1) * limit;
      setOrders(filtered.slice(startIdx, startIdx + limit));
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getOrderById = useCallback(async (id: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      const order = mockCommercialOrders.find(o => o.id === id);
      return order || null;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = useCallback(async (payload: any) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newOrder: CommercialOrder = {
        id: String(mockCommercialOrders.length + 1),
        ...payload,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockCommercialOrders.push(newOrder);
      setOrders(prev => [newOrder, ...prev]);
      return newOrder;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateOrder = useCallback(async (id: string, payload: any) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const order = mockCommercialOrders.find(o => o.id === id);
      if (order) {
        Object.assign(order, payload, { updatedAt: new Date() });
        setOrders(prev => prev.map(o => o.id === id ? order : o));
        return order;
      }
      return null;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteOrder = useCallback(async (id: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const idx = mockCommercialOrders.findIndex(o => o.id === id);
      if (idx > -1) {
        mockCommercialOrders.splice(idx, 1);
        setOrders(prev => prev.filter(o => o.id !== id));
        return true;
      }
      return false;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return { 
    orders, 
    loading, 
    error, 
    total, 
    fetchOrders, 
    getOrderById,
    createOrder, 
    updateOrder, 
    deleteOrder 
  };
}
