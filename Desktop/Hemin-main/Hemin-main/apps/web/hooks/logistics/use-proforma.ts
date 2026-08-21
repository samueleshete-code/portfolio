/**
 * Custom hook for proforma invoices data fetching
 */

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { ProformaInvoice } from '@/types/logistics';
import { ListProformaResponse, CreateProformaRequest } from '@/types/api';
import { API_ENDPOINTS } from '@/lib/constants';

export interface UseProformaParams {
  page?: number;
  limit?: number;
  status?: string;
}

export function useProforma({ page = 1, limit = 10, status }: UseProformaParams = {}) {
  const [proformas, setProformas] = useState<ProformaInvoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchProformas = useCallback(async () => {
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

      const response = await apiClient.get<ListProformaResponse>(API_ENDPOINTS.PROFORMA, { params });
      setProformas(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch proforma invoices');
    } finally {
      setLoading(false);
    }
  }, [page, limit, status]);

  const getProformaById = useCallback(async (id: string): Promise<ProformaInvoice | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<ProformaInvoice>(API_ENDPOINTS.PROFORMA_DETAIL(id));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch proforma invoice');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProforma = useCallback(async (data: CreateProformaRequest): Promise<ProformaInvoice | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post<ProformaInvoice>(API_ENDPOINTS.PROFORMA, data);
      setProformas((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create proforma invoice');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProforma = useCallback(async (id: string, data: Partial<ProformaInvoice>): Promise<ProformaInvoice | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.put<ProformaInvoice>(API_ENDPOINTS.PROFORMA_DETAIL(id), data);
      setProformas((prev) => prev.map((item) => (item.id === id ? response : item)));
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to update proforma invoice');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProforma = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.delete(API_ENDPOINTS.PROFORMA_DETAIL(id));
      setProformas((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete proforma invoice');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    proformas,
    loading,
    error,
    total,
    fetchProformas,
    getProformaById,
    createProforma,
    updateProforma,
    deleteProforma,
  };
}
