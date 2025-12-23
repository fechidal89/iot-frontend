
import { useState, useEffect } from 'react';
import { getOffices } from '../services/api';
import type { Office } from '../types/dto';

export const useOffices = () => {
  const [offices, setOffices] = useState<Office[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOffices = async () => {
      setIsLoading(true);
      try {
        const data = await getOffices();
        setOffices(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffices();
  }, []);

  return { offices, isLoading, error };
};
