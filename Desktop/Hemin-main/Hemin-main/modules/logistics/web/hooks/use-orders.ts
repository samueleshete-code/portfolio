/**
 * Custom hook for orders data fetching
 */

import { useState, useCallback, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { Order } from '@/types/logistics';
import { ListOrdersResponse, CreateOrderRequest } from '@/types/api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface UseOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useOrders({ page = 1, limit = 10, status }: UseOrdersParams = {}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params: any = {
        page,
        limit,
      };

      if (status) {
        params.status = status;
      }

      const response = await apiClient.get<ListOrdersResponse>(API_ENDPOINTS.ORDERS, { params });
      setOrders(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getOrderById = useCallback(async (id: string): Promise<Order | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<Order>(API_ENDPOINTS.ORDER_DETAIL(id));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch order');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = useCallback(async (data: CreateOrderRequest): Promise<Order | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<Order>(API_ENDPOINTS.ORDERS, data);
      setOrders((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create order');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateOrder = useCallback(async (id: string, data: Partial<Order>): Promise<Order | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.put<Order>(API_ENDPOINTS.ORDER_DETAIL(id), data);
      setOrders((prev) => prev.map((order) => (order.id === id ? response : order)));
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
      await apiClient.delete(API_ENDPOINTS.ORDER_DETAIL(id));
      setOrders((prev) => prev.filter((order) => order.id !== id));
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
