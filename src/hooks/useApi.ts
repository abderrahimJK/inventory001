import { useState, useCallback } from 'react';

export function useApi<T>(fn: (...args: any[]) => Promise<T>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const call = useCallback(
    async (...args: any[]) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fn(...args);
        return data as T;
      } catch (e: any) {
        setError(e);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [fn],
  );

  return { call, loading, error };
}
