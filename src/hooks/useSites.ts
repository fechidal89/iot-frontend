
import { useState, useEffect } from 'react';
import { getSites } from '../services/api';
import type { Site } from '../types/dto';

export const useSites = () => {
  const [sites, setSites] = useState<Site[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSites = async () => {
      setIsLoading(true);
      try {
        const data = await getSites();
        setSites(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSites();
  }, []);

  return { sites, isLoading, error };
};
