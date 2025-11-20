export type TokenCategory = 'new_pairs' | 'final_stretch' | 'migrated';

export type Chain = 'SOL' | 'ETH' | 'BASE' | 'ARB' | 'BSC';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type Token = {
  id: string;
  name: string;
  symbol: string;
  category: TokenCategory;
  chain: Chain;
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  holders: number;
  createdMinutesAgo?: number;
  migratedFrom?: string;
  imageUrl?: string;
  tags: string[];
  auditScore: number;
  finalStretchProgress?: number;
  sentiment?: 'Hot' | 'Steady' | 'Cooling';
  risk: RiskLevel;
  pairUrl?: string;
};

export type SortField =
  | 'price'
  | 'change24h'
  | 'volume24h'
  | 'liquidity'
  | 'marketCap';

export type SortDirection = 'asc' | 'desc';
