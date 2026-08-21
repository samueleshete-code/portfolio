/**
 * Custom hook for non-commercial orders data fetching
 */

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { NonCommercialOrderNC } from '@/types/logistics';
import { API_ENDPOINTS } from '@/lib/constants';

export interface UseNonCommercialOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useNonCommercialOrders({ page = 1, limit = 10, status }: UseNonCommercialOrdersParams = {}) {
  const [orders, setOrders] = useState<NonCommercialOrderNC[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params: any = { page, limit };
      if (status) params.status = status;

      const response = await apiClient.get(`/logistics/non-commercial/orders`, { params });
      setOrders(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getOrderById = useCallback(async (id: string): Promise<NonCommercialOrderNC | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get(`/logistics/non-commercial/orders/${id}`);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch order');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = useCallback(async (data: any): Promise<NonCommercialOrderNC | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post(`/logistics/non-commercial/orders`, data);
      setOrders((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create order');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateOrder = useCallback(async (id: string, data: any): Promise<NonCommercialOrderNC | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.put(`/logistics/non-commercial/orders/${id}`, data);
      setOrders((prev) => prev.map((item) => (item.id === id ? response : item)));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to update order');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteOrder = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.delete(`/logistics/non-commercial/orders/${id}`);
      setOrders((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete order');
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
    deleteOrder,
  };
}
