import { TokenCategory } from '@/lib/types/token';

export const CATEGORY_META: Record<
  TokenCategory,
  { title: string; subtitle: string; accent: string }
> = {
  new_pairs: {
    title: 'New pairs',
    subtitle: 'Fresh liquidity and day-one entries',
    accent: '#7ad7f0',
  },
  final_stretch: {
    title: 'Final stretch',
    subtitle: 'Moments before discovery unlocks',
    accent: '#8df29c',
  },
  migrated: {
    title: 'Migrated',
    subtitle: 'Upgraded contracts and revived liquidity',
    accent: '#fbbf24',
  },
};

export const tokenQueryKey = (category: TokenCategory) => ['tokens', category];
