import { tokenCatalog } from '@/lib/mock/tokens';
import { Token, TokenCategory } from '@/lib/types/token';

const delay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const fetchTokens = async (category: TokenCategory): Promise<Token[]> => {
  // Keep mock latency light to make the UI feel more responsive.
  const latency = 120 + Math.random() * 140;
  await delay(latency);

  if (Math.random() < 0.03) {
    throw new Error('Upstream pulse feed temporarily unavailable.');
  }

  return tokenCatalog[category];
};
