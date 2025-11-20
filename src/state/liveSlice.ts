import { PayloadAction, createSlice } from '@reduxjs/toolkit';

type LiveQuote = {
  price?: number;
  change24h?: number;
  volume24h?: number;
  liquidity?: number;
  marketCap?: number;
  lastUpdate: number;
};

type LiveState = {
  quotes: Record<string, LiveQuote>;
};

const initialState: LiveState = {
  quotes: {},
};

type UpsertQuotePayload = {
  id: string;
  price?: number;
  change24h?: number;
  volume24h?: number;
  liquidity?: number;
  marketCap?: number;
};

const liveSlice = createSlice({
  name: 'live',
  initialState,
  reducers: {
    upsertQuote(state, action: PayloadAction<UpsertQuotePayload>) {
      const existing = state.quotes[action.payload.id] ?? {
        lastUpdate: Date.now(),
      };
      state.quotes[action.payload.id] = {
        ...existing,
        ...action.payload,
        lastUpdate: Date.now(),
      };
    },
    bulkMerge(state, action: PayloadAction<UpsertQuotePayload[]>) {
      action.payload.forEach((quote) => {
        const existing = state.quotes[quote.id] ?? { lastUpdate: Date.now() };
        state.quotes[quote.id] = {
          ...existing,
          ...quote,
          lastUpdate: Date.now(),
        };
      });
    },
    clearLive(state) {
      state.quotes = {};
    },
  },
});

export const { upsertQuote, bulkMerge, clearLive } = liveSlice.actions;

export default liveSlice.reducer;

export const liveSelectors = {
  byId: (state: { live: LiveState }) => state.live.quotes,
};
