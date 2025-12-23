
import { useState, useEffect } from 'react';
import { getOfficeById } from '../services/api';
import type { Office } from '../types/dto';

export const useOffice = (id: string) => {
  const [office, setOffice] = useState<Office | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchOffice = async () => {
      setIsLoading(true);
      try {
        const data = await getOfficeById(id);
        setOffice(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffice();
  }, [id]);

  return { office, isLoading, error };
};
