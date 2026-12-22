import { useCallback, useEffect, useState } from 'react';
import { portfolioService } from '../services/portfolioService';

export const usePortfolio = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refetch = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const overview = await portfolioService.getOverview();
      setData(overview);
    } catch (err) {
      setError(err.message || 'Unable to load portfolio data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
};
