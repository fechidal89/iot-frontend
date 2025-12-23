
import { useState, useEffect, useCallback } from 'react';
import { getBookings } from '../services/api';
import type { Booking, PaginatedBookings } from '../types/dto';

export const useBookings = (initialPage = 1, initialLimit = 10) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pagination, setPagination] = useState<PaginatedBookings['meta'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const fetchBookings = useCallback(async (p: number, l: number) => {
    setIsLoading(true);
    try {
      const data = await getBookings(p, l);
      setBookings(data.items);
      setPagination(data.meta);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings(page, limit);
  }, [fetchBookings, page, limit]);

  const refetch = () => {
    fetchBookings(page, limit);
  }

  return { bookings, pagination, isLoading, error, setPage, setLimit, refetch };
};
