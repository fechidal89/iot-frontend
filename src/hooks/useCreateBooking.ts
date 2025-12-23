
import { useState, useCallback } from 'react';
import { createBooking } from '../services/api';
import type { CreateBookingDto } from '../types/dto';

export const useCreateBooking = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCreateBooking = useCallback(async (booking: CreateBookingDto) => {
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);
    try {
      await createBooking(booking);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { createBooking: handleCreateBooking, isLoading, error, isSuccess };
};
