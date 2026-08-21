/**
 * Custom hook for customs declarations data fetching
 */

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { CustomsDeclaration } from '@/types/logistics';
import { ListCustomsResponse, CreateCustomsRequest } from '@/types/api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface UseCustomsParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useCustoms({ page = 1, limit = 10, status }: UseCustomsParams = {}) {
  const [customs, setCustoms] = useState<CustomsDeclaration[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchCustoms = useCallback(async () => {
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

      const response = await apiClient.get<ListCustomsResponse>(API_ENDPOINTS.CUSTOMS, { params });
      setCustoms(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch customs declarations');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getCustomsById = useCallback(async (id: string): Promise<CustomsDeclaration | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<CustomsDeclaration>(API_ENDPOINTS.CUSTOMS_DETAIL(id));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch customs declaration');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCustoms = useCallback(async (data: CreateCustomsRequest): Promise<CustomsDeclaration | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<CustomsDeclaration>(API_ENDPOINTS.CUSTOMS, data);
      setCustoms((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create customs declaration');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCustoms = useCallback(async (id: string, data: Partial<CustomsDeclaration>): Promise<CustomsDeclaration | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.put<CustomsDeclaration>(API_ENDPOINTS.CUSTOMS_DETAIL(id), data);
      setCustoms((prev) => prev.map((item) => (item.id === id ? response : item)));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to update customs declaration');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCustoms = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.delete(API_ENDPOINTS.CUSTOMS_DETAIL(id));
      setCustoms((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete customs declaration');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    customs,
    loading,
    error,
    total,
    fetchCustoms,
    getCustomsById,
    createCustoms,
    updateCustoms,
    deleteCustoms,
  };
}
