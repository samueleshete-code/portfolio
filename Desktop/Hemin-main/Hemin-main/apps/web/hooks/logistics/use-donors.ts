/**
 * Custom hook for donor management
 */

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';
import { DonorProfile } from '@/types/logistics';

export function useDonors() {
  const [donors, setDonors] = useState<DonorProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchDonors = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get(`/logistics/non-commercial/donors`, {
        params: { page, limit },
      });
      setDonors(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch donors');
    } finally {
      setLoading(false);
    }
  }, []);

  const getDonorById = useCallback(async (id: string): Promise<DonorProfile | null> => {
    setLoading(true);
    try {
      const response = await apiClient.get(`/logistics/non-commercial/donors/${id}`);
      return response;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createDonor = useCallback(async (data: any): Promise<DonorProfile | null> => {
    setLoading(true);
    try {
      const response = await apiClient.post(`/logistics/non-commercial/donors`, data);
      setDonors((prev) => [response, ...prev]);
      return response;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateDonor = useCallback(async (id: string, data: any): Promise<DonorProfile | null> => {
    setLoading(true);
    try {
      const response = await apiClient.put(`/logistics/non-commercial/donors/${id}`, data);
      setDonors((prev) => prev.map((item) => (item.id === id ? response : item)));
      return response;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteDonor = useCallback(async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      await apiClient.delete(`/logistics/non-commercial/donors/${id}`);
      setDonors((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    donors,
    loading,
    error,
    total,
    fetchDonors,
    getDonorById,
    createDonor,
    updateDonor,
    deleteDonor,
  };
}
