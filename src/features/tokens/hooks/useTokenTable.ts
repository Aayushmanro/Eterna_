import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchTokens } from '@/lib/services/tokenService';
import { tokenCatalog } from '@/lib/mock/tokens';
import { TokenCategory } from '@/lib/types/token';
import { useAppSelector } from '@/state/hooks';
import { liveSelectors } from '@/state/liveSlice';
import { selectors as uiSelectors } from '@/state/uiSlice';
import { tokenQueryKey } from '../constants';

export const useTokenTable = (category: TokenCategory) => {
  const live = useAppSelector(liveSelectors.byId);
  const liveVersion = useAppSelector(liveSelectors.version);
  const sortPreference = useAppSelector((state) => uiSelectors.sort(state, category));

  const { data, isPending, isFetching, error, refetch } = useQuery({
    queryKey: tokenQueryKey(category),
    queryFn: () => fetchTokens(category),
    placeholderData: (prev) => prev,
    initialData: () => tokenCatalog[category],
  });

  const visibleCount = useMemo(
    () => Math.min(40, data?.length ?? 0),
    [data?.length],
  );

  const rows = useMemo(() => {
    const now = Date.now();
    const recencyWindowMs = 6500;
    const recencyScore = (tokenId: string) => {
      const updatedAt = live[tokenId]?.lastUpdate;
      if (!updatedAt) return 0;
      const age = now - updatedAt;
      if (age > recencyWindowMs) return 0;
      return (recencyWindowMs - age) / recencyWindowMs;
    };

    const merged = (data ?? []).map((token) => {
      const liveQuote = live[token.id];
      if (!liveQuote) return token;
      return {
        ...token,
        ...liveQuote,
      };
    });

    const sorted = merged.sort((a, b) => {
      const field = sortPreference.field;
      const direction = sortPreference.direction === 'asc' ? 1 : -1;
      const aVal = a[field] ?? 0;
      const bVal = b[field] ?? 0;
      const recencyDelta = recencyScore(b.id) - recencyScore(a.id);

      if (recencyDelta !== 0) {
        return recencyDelta;
      }

      const metricDelta = (aVal - bVal) * direction;
      if (metricDelta !== 0) return metricDelta;

      // Bubble the most recently updated tokens upward when metrics tie.
      const aUpdated = live[a.id]?.lastUpdate ?? 0;
      const bUpdated = live[b.id]?.lastUpdate ?? 0;
      if (aUpdated !== bUpdated) return bUpdated - aUpdated;

      return a.name.localeCompare(b.name);
    });

    return sorted.slice(0, visibleCount);
  }, [data, live, liveVersion, sortPreference.direction, sortPreference.field, visibleCount]);

  return {
    rows,
    isLoading: isPending,
    isFetching,
    error,
    refetch,
    sortPreference,
    total: data?.length ?? 0,
  };
};
