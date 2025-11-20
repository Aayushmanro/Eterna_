import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { tokenSocket } from '@/lib/services/liveSocket';
import { Token, TokenCategory } from '@/lib/types/token';
import { useAppDispatch } from '@/state/hooks';
import { upsertQuote } from '@/state/liveSlice';
import { tokenQueryKey } from '../constants';

export const useTokenLiveUpdates = (categories: TokenCategory[]) => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribe = tokenSocket.subscribe((update) => {
      dispatch(upsertQuote(update));
      categories.forEach((category) => {
        queryClient.setQueryData<Token[] | undefined>(
          tokenQueryKey(category),
          (prev) =>
            prev?.map((token) =>
              token.id === update.id ? { ...token, ...update } : token,
            ),
        );
      });
    });

    return unsubscribe;
  }, [categories, dispatch, queryClient]);
};
