'use client';

import { useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Tooltip } from '@/components/ui/tooltip';
import { InfoIcon, SparkleIcon } from '@/components/ui/icons';
import { NavBar } from '@/components/chrome/NavBar';
import { Toolbar } from '@/components/chrome/Toolbar';
import { FooterBar } from '@/components/chrome/FooterBar';
import { TokenTable } from '@/features/tokens/components/TokenTable';
import { useTokenLiveUpdates } from '@/features/tokens/hooks/useTokenLiveUpdates';
import { Token } from '@/lib/types/token';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils/format';
import { allTokens } from '@/lib/mock/tokens';
import { ErrorBoundary } from '@/components/error-boundary';
import { useAppDispatch, useAppSelector } from '@/state/hooks';
import { liveSelectors } from '@/state/liveSlice';
import { closeTokenModal, openTokenModal, selectors as uiSelectors } from '@/state/uiSlice';
import { CATEGORY_META } from '@/features/tokens/constants';

export default function Home() {
  useTokenLiveUpdates(['new_pairs', 'final_stretch', 'migrated']);
  const dispatch = useAppDispatch();
  const modalId = useAppSelector((state) => uiSelectors.modalId(state));
  const liveQuotes = useAppSelector(liveSelectors.byId);

  const activeToken = useMemo(() => {
    if (!modalId) return undefined;
    const base = allTokens.find((token) => token.id === modalId);
    if (!base) return undefined;
    const live = liveQuotes[modalId];
    return live ? ({ ...base, ...live } as Token) : base;
  }, [liveQuotes, modalId]);

  const handleOpenModal = (token: Token) => dispatch(openTokenModal(token.id));
  const handleCloseModal = () => dispatch(closeTokenModal());

  return (
    <>
      <NavBar />
      <main className="mx-auto flex h-[calc(100vh-110px)] w-full max-w-none flex-col gap-1.5 overflow-hidden px-3 pb-16 pt-2 md:px-4">
        <Toolbar />

        <ErrorBoundary>
          <div className="grid flex-1 min-h-0 gap-0 overflow-hidden lg:grid-cols-3">
            <div className="h-full min-h-0 overflow-hidden">
              <TokenTable category="new_pairs" onSelectToken={handleOpenModal} />
            </div>
            <div className="h-full min-h-0 overflow-hidden">
              <TokenTable category="final_stretch" onSelectToken={handleOpenModal} />
            </div>
            <div className="h-full min-h-0 overflow-hidden">
              <TokenTable category="migrated" onSelectToken={handleOpenModal} />
            </div>
          </div>
        </ErrorBoundary>

        <Modal
          title={activeToken ? `${activeToken.name} • ${activeToken.symbol}` : 'Token'}
          description={
            activeToken
              ? 'Live liquidity profile with change-aware gradients and mock streaming values.'
              : ''
          }
          open={Boolean(activeToken)}
          onOpenChange={(open) => {
            if (!open) handleCloseModal();
          }}
          footer={
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
              <span>Alert me on ±3% moves</span>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={handleCloseModal}>
                  Close
                </Button>
                <Button>
                  Add to watchlist
                </Button>
              </div>
            </div>
          }
        >
          {activeToken ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3">
                <span className="text-white/60">Price</span>
                <span className="text-lg font-semibold text-white">
                  {formatCurrency(activeToken.price)}
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs uppercase tracking-[0.08em] text-white/60">24h change</p>
                  <p
                    className={
                      activeToken.change24h >= 0
                        ? 'text-lg font-semibold text-[var(--color-success)]'
                        : 'text-lg font-semibold text-[var(--color-danger)]'
                    }
                  >
                    {formatPercent(activeToken.change24h)}
                  </p>
                </div>
                <div className="space-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs uppercase tracking-[0.08em] text-white/60">Market cap</p>
                  <p className="text-lg font-semibold text-white">
                    {formatNumber(activeToken.marketCap)}
                  </p>
                </div>
                <div className="space-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs uppercase tracking-[0.08em] text-white/60">Liquidity</p>
                  <p className="text-lg font-semibold text-white">
                    {formatNumber(activeToken.liquidity)}
                  </p>
                </div>
                <div className="space-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-xs uppercase tracking-[0.08em] text-white/60">Holders</p>
                  <p className="text-lg font-semibold text-white">
                    {formatNumber(activeToken.holders)}
                  </p>
                </div>
              </div>
              <Card className="bg-white/[0.02]">
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.08em] text-white/60">
                  {activeToken.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-2 py-1 text-[11px] font-semibold text-white">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-sm text-white/70">
                  Verified on {CATEGORY_META[activeToken.category].title} stream. Streaming data uses a
                  mock websocket with eased background flashes to highlight movement without layout shifts.
                </div>
              </Card>
            </div>
          ) : null}
        </Modal>
      </main>
      <FooterBar />
    </>
  );
}
