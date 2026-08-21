/**
 * Custom hook for shipments data fetching
 */

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { Shipment } from '@/types/logistics';
import { ListShipmentsResponse, CreateShipmentRequest } from '@/types/api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface useShipmentsParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useShipments({ page = 1, limit = 10, status }: useShipmentsParams = {}) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchShipments = useCallback(async () => {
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

      const response = await apiClient.get<ListShipmentsResponse>(API_ENDPOINTS.SHIPMENTS, { params });
      setShipments(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch shipments');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getShipmentById = useCallback(async (id: string): Promise<Shipment | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<Shipment>(API_ENDPOINTS.SHIPMENT_DETAIL(id));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch shipment');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createShipment = useCallback(async (data: CreateShipmentRequest): Promise<Shipment | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<Shipment>(API_ENDPOINTS.SHIPMENTS, data);
      setShipments((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create shipment');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateShipment = useCallback(async (id: string, data: Partial<Shipment>): Promise<Shipment | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.put<Shipment>(API_ENDPOINTS.SHIPMENT_DETAIL(id), data);
      setShipments((prev) => prev.map((item) => (item.id === id ? response : item)));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to update shipment');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteShipment = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.delete(API_ENDPOINTS.SHIPMENT_DETAIL(id));
      setShipments((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete shipment');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    shipments,
    loading,
    error,
    total,
    fetchShipments,
    getShipmentById,
    createShipment,
    updateShipment,
    deleteShipment,
  };
}
