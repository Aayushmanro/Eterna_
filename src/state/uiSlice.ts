import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SortDirection, SortField, TokenCategory } from '@/lib/types/token';

type SortPreference = {
  field: SortField;
  direction: SortDirection;
};

type UiState = {
  activeCategory: TokenCategory;
  activeModalId?: string;
  hoveredTokenId?: string;
  sort: Record<TokenCategory, SortPreference>;
};

const defaultSort: SortPreference = { field: 'volume24h', direction: 'desc' };

const initialState: UiState = {
  activeCategory: 'new_pairs',
  sort: {
    new_pairs: defaultSort,
    final_stretch: { field: 'liquidity', direction: 'desc' },
    migrated: { field: 'marketCap', direction: 'desc' },
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveCategory(state, action: PayloadAction<TokenCategory>) {
      state.activeCategory = action.payload;
    },
    toggleSort(
      state,
      action: PayloadAction<{ category: TokenCategory; field: SortField }>,
    ) {
      const current = state.sort[action.payload.category];
      if (current.field === action.payload.field) {
        current.direction = current.direction === 'asc' ? 'desc' : 'asc';
      } else {
        current.field = action.payload.field;
        current.direction = 'desc';
      }
    },
    openTokenModal(state, action: PayloadAction<string>) {
      state.activeModalId = action.payload;
    },
    closeTokenModal(state) {
      state.activeModalId = undefined;
    },
    setHoveredToken(state, action: PayloadAction<string | undefined>) {
      state.hoveredTokenId = action.payload;
    },
  },
});

export const {
  setActiveCategory,
  toggleSort,
  openTokenModal,
  closeTokenModal,
  setHoveredToken,
} = uiSlice.actions;

export default uiSlice.reducer;

export const selectors = {
  activeCategory: (state: { ui: UiState }) => state.ui.activeCategory,
  modalId: (state: { ui: UiState }) => state.ui.activeModalId,
  hovered: (state: { ui: UiState }) => state.ui.hoveredTokenId,
  sort: (state: { ui: UiState }, category: TokenCategory) =>
    state.ui.sort[category],
};
