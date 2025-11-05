import { useCallback, useState } from 'react';
import type { ApiError } from '../utils/apiClient';

export function useApi<T>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const call = useCallback(async (requestFn: () => Promise<T>): Promise<T | null> => {
    setLoading(true);
    setError(null);

    try {
      const result = await requestFn();
      return result;
    } catch (err) {
      const apiError = err as ApiError;
      console.error('[API error]', apiError);
      setError(apiError);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    call,
    setError
  };
}
