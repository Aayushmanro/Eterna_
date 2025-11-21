'use client';

import { memo } from 'react';
import { Token } from '@/lib/types/token';
import { formatNumber, formatPercent } from '@/lib/utils/format';
import { TokenCardSample, CardProps as SampleCardProps } from '@/features/tokens/components/TokenCardSample';
import { useFlashDelta } from '@/features/tokens/hooks/useFlashDelta';

type TokenRowProps = {
  token: Token;
  onOpenModal: (token: Token) => void;
};

function TokenRowComponent({ token, onOpenModal }: TokenRowProps) {
  const shortId = token.id.length > 8 ? `${token.id.slice(0, 4)}...${token.id.slice(-4)}` : token.id;
  const changeFlash = useFlashDelta(token.change24h);
  const marketCapFlash = useFlashDelta(token.marketCap);
  const volumeFlash = useFlashDelta(token.volume24h);
  const liquidityFlash = useFlashDelta(token.liquidity);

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
    flashes: {
      primaryStat: changeFlash,
      badges: {
        MC: marketCapFlash,
        Vol: volumeFlash,
        Liq: liquidityFlash,
      },
    },
  };

  return (
    <div
      className="group relative border-[0.5px] border-t-0 first:border-t-[0.5px] border-white/20 border-r-0 bg-[#0b0f18] transition hover:-translate-y-[1px] hover:border-white/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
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
