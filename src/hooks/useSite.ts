import { useEffect, useState } from 'react';
import { getSite } from '../services/api';
import type { Site } from '../types/dto';

export function useSite(id: string) {
  const [site, setSite] = useState<Site | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    getSite(id)
      .then(setSite)
      .catch((err) => setError(err?.message || 'Error loading site'))
      .finally(() => setIsLoading(false));
  }, [id]);

  return { site, isLoading, error };
}
