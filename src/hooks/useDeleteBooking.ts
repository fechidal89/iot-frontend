
import { useState, useCallback } from 'react';
import { deleteBooking } from '../services/api';

export const useDeleteBooking = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteBooking = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteBooking(id);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { deleteBooking: handleDeleteBooking, isLoading, error };
};
