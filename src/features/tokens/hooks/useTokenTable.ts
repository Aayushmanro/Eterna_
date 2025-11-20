import { useMemo, useEffect, useState } from 'react';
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
  const sortPreference = useAppSelector((state) => uiSelectors.sort(state, category));
  const [visibleCount, setVisibleCount] = useState(40);

  const { data, isPending, isFetching, error, refetch } = useQuery({
    queryKey: tokenQueryKey(category),
    queryFn: () => fetchTokens(category),
    placeholderData: (prev) => prev,
    initialData: () => tokenCatalog[category],
  });

  const dataLength = data?.length ?? 0;

  useEffect(() => {
    if (!dataLength) return;
    setVisibleCount(Math.min(40, dataLength));
  }, [dataLength]);

  const rows = useMemo(() => {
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
      const metricDelta = (aVal - bVal) * direction;
      if (metricDelta !== 0) return metricDelta;

      // Bubble the most recently updated tokens upward when metrics tie.
      const aUpdated = live[a.id]?.lastUpdate ?? 0;
      const bUpdated = live[b.id]?.lastUpdate ?? 0;
      if (aUpdated !== bUpdated) return bUpdated - aUpdated;

      return a.name.localeCompare(b.name);
    });

    return sorted.slice(0, visibleCount);
  }, [data, live, sortPreference.direction, sortPreference.field, visibleCount]);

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
