'use client';

import { memo } from 'react';
import { Token } from '@/lib/types/token';
import { formatNumber, formatPercent } from '@/lib/utils/format';
import { TokenCardSample, CardProps as SampleCardProps } from '@/features/tokens/components/TokenCardSample';

type TokenRowProps = {
  token: Token;
  onOpenModal: (token: Token) => void;
};

function TokenRowComponent({ token, onOpenModal }: TokenRowProps) {
  const shortId = token.id.length > 8 ? `${token.id.slice(0, 4)}...${token.id.slice(-4)}` : token.id;

  const cardProps: SampleCardProps = {
    avatarUrl: token.imageUrl,
    handle: token.symbol,
    fullName: token.name,
    shortId,
    primaryStat: formatPercent(token.change24h),
    proCount: token.holders,
    traderCount: Math.max(0, Math.round(token.volume24h / 1_000)),
    trophyCount: Math.max(0, Math.round(token.liquidity / 1_000)),
    crownProgress: token.chain,
    badges: [
      { label: 'MC', value: formatNumber(token.marketCap) },
      { label: 'Vol', value: formatNumber(token.volume24h) },
      { label: 'Liq', value: formatNumber(token.liquidity) },
    ],
  };

  return (
    <div
      className="border-[0.5px] border-t-0 first:border-t-[0.5px] border-white/20 border-r-0 hover:border-white/30 transition"
      role="button"
      tabIndex={0}
      onClick={() => onOpenModal(token)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onOpenModal(token);
      }}
    >
      <TokenCardSample {...cardProps} />
    </div>
  );
}

export const TokenRow = memo(TokenRowComponent);
