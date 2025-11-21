'use client';

import type { CSSProperties } from 'react';
import React, { useState } from 'react';
import { TokenRow } from './TokenRow';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowUpDownIcon, InfoIcon, ListIcon, SparkleIcon, XIcon } from '@/components/ui/icons';
import { CATEGORY_META } from '../constants';
import { SortField, Token, TokenCategory } from '@/lib/types/token';
import { cn } from '@/lib/utils/cn';
import { useTokenTable } from '../hooks/useTokenTable';
import { useAppDispatch } from '@/state/hooks';
import { toggleSort } from '@/state/uiSlice';
import * as PopoverPrimitive from '@radix-ui/react-popover';

type TokenTableProps = {
  category: TokenCategory;
  onSelectToken: (token: Token) => void;
};

const skeletonRows = Array.from({ length: 4 }).map((_, idx) => idx);

const sortOptions: { label: string; field: SortField }[] = [
  { label: 'Price', field: 'price' },
  { label: '24h', field: 'change24h' },
  { label: 'Volume', field: 'volume24h' },
  { label: 'Liquidity', field: 'liquidity' },
  { label: 'MC', field: 'marketCap' },
];

export function TokenTable({ category, onSelectToken }: TokenTableProps) {
  const dispatch = useAppDispatch();
  const { rows, isLoading, isFetching, error, refetch, sortPreference } = useTokenTable(category);
  const meta = CATEGORY_META[category];
  const rowHeight = '68px';

  const scrollSizing: CSSProperties = {
    ['--row-height' as string]: rowHeight,
  };

  return (
    <div className="relative grid h-full grid-rows-[auto,1fr] gap-0 overflow-hidden bg-[#0f1014]">
      {isFetching && !isLoading ? (
        <div className="shimmer absolute left-0 right-0 top-0 z-10 h-[3px] bg-[rgba(99,212,255,0.18)]" />
      ) : null}

      <header className="flex items-center justify-between gap-3 border-[0.5px] border-white/20 border-r-0 bg-[#0f1014] px-3 py-1.5">
        <p className="text-[13px] font-semibold text-white leading-tight">
          {meta.title}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-[6px] text-[11px] font-semibold text-white/80 lg:flex">
            {sortOptions.map((option) => {
              const active = sortPreference.field === option.field;
              const direction = sortPreference.direction;
              const arrow =
                direction === 'desc' ? (
                  <span className="text-[11px] text-[#5dd2ff]">▼</span>
                ) : (
                  <span className="text-[11px] text-[#5dd2ff]">▲</span>
                );
              return (
                <button
                  key={option.field}
                  className={cn(
                    'group flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors',
                    active
                      ? 'bg-white/10 text-white shadow-[0_8px_20px_rgba(0,0,0,0.3)]'
                      : 'text-white/60 hover:text-white hover:bg-white/5',
                  )}
                  onClick={() => dispatch(toggleSort({ category, field: option.field }))}
                  aria-pressed={active}
                >
                  <ArrowUpDownIcon
                    className={cn(
                      'h-3.5 w-3.5 text-white/60 transition duration-150 group-hover:text-[#8ecbff]',
                      active && 'text-[#5dd2ff]',
                    )}
                  />
                  <span>{option.label}</span>
                  {active ? arrow : null}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-white/80">
            <div className="flex items-center gap-1">
              <SparkleIcon className="h-3.5 w-3.5 text-white/70" />
              <span className="text-white/80">0</span>
            </div>
            <span className="h-4 w-px bg-white/12" />
            <ListIcon className="h-4 w-4 text-[#7fb3ff]" />
            <span className="h-4 w-px bg-white/12" />
            {['P1', 'P2', 'P3'].map((phase) => (
              <button
                key={phase}
                className={cn(
                  'rounded-full px-2 py-0.5 text-[11px] font-semibold transition',
                  phase === 'P1'
                    ? 'text-[#7fb3ff]'
                    : 'text-white/60 hover:text-white',
                )}
                onClick={() => dispatch(toggleSort({ category, field: sortPreference.field }))}
              >
                {phase}
              </button>
            ))}
          </div>
          <FilterPopoverButton activeCategory={category} />
        </div>
      </header>

      <div className="thin-scrollbar relative flex-1 min-h-0 space-y-0 overflow-y-auto pr-0 bg-[#0f1014]" style={scrollSizing}>
        {isLoading ? (
          <div className="pointer-events-none absolute inset-0 shimmer bg-white/[0.03]" />
        ) : null}

        {isLoading &&
          skeletonRows.map((row) => <TokenRowSkeleton key={row} />)}

        {!isLoading && error ? (
          <div className="border-[0.5px] border-red-500/25 border-r-0 bg-red-500/10 p-4 text-sm text-red-100">
            <div className="flex items-center gap-2">
              <InfoIcon className="h-4 w-4" />
              <p>{String(error.message)}</p>
            </div>
            <button
              className="mt-3 bg-red-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-red-100"
              onClick={() => refetch()}
            >
              Retry
            </button>
          </div>
        ) : null}

        {!isLoading &&
          !error &&
          rows.map((token) => (
            <TokenRow
              key={token.id}
              token={token}
              onOpenModal={() => onSelectToken(token)}
            />
          ))}
      </div>

    </div>
  );
}

function TokenRowSkeleton() {
  return (
    <div className="group grid grid-cols-[64px,1.35fr,1fr,auto] items-center gap-3 border-[0.5px] border-t-0 first:border-t-[0.5px] border-white/20 border-r-0 bg-[#0f1014] p-3 min-h-[var(--row-height,auto)]">
      <div className="flex items-center gap-3">
        <Skeleton className="h-12 w-12" />
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-32" />
          <div className="flex gap-2">
            <Skeleton className="h-2.5 w-12" />
            <Skeleton className="h-2.5 w-12" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-full" />
      </div>
      <div className="flex items-center justify-end gap-3">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-20" />
      </div>
      <Skeleton className="h-8 w-20" />
    </div>
  );
}

type FilterPopoverButtonProps = {
  activeCategory: TokenCategory;
};

const protocolOptions = [
  { id: 'pump', label: 'Pump', color: '#25d07d' },
  { id: 'bags', label: 'Bags', color: '#5cdb73' },
  { id: 'daos', label: 'Daos.fun', color: '#5fb4f2' },
  { id: 'believe', label: 'Believe', color: '#5cd3a5' },
  { id: 'boop', label: 'Boop', color: '#4db0ff' },
  { id: 'mayhem', label: 'Mayhem', color: '#d65aff' },
  { id: 'moonshot', label: 'Moonshot', color: '#be5df9' },
  { id: 'candle', label: 'Candle', color: '#ff8354' },
  { id: 'jupiter', label: 'Jupiter Studio', color: '#e09336' },
  { id: 'launchlab', label: 'LaunchLab', color: '#5cb0ff' },
  { id: 'bonk', label: 'Bonk', color: '#f7a03c' },
  { id: 'heaven', label: 'Heaven', color: '#f2b5ff' },
  { id: 'sugar', label: 'Sugar', color: '#ffbaba' },
  { id: 'moonit', label: 'Moonit', color: '#5dd2ff' },
  { id: 'dynamic', label: 'Dynamic BC', color: '#f55757' },
];

const quoteOptions = [
  { id: 'sol', label: 'SOL', color: '#4fd1c5' },
  { id: 'usdc', label: 'USDC', color: '#60a5fa' },
  { id: 'usdt', label: 'USDT', color: '#f6c200' },
];

const categoryTabs: { id: TokenCategory; label: string }[] = [
  { id: 'new_pairs', label: 'New Pairs' },
  { id: 'final_stretch', label: 'Final Stretch' },
  { id: 'migrated', label: 'Migrated' },
];

function FilterPopoverButton({ activeCategory }: FilterPopoverButtonProps) {
  const [selectedProtocols, setSelectedProtocols] = useState<Set<string>>(new Set(['pump', 'bags', 'believe']));
  const [selectedQuotes, setSelectedQuotes] = useState<Set<string>>(new Set(['sol', 'usdc']));

  const toggleProtocol = (id: string) => {
    setSelectedProtocols((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleQuote = (id: string) => {
    setSelectedQuotes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllProtocols = () => setSelectedProtocols(new Set(protocolOptions.map((p) => p.id)));
  const clearProtocols = () => setSelectedProtocols(new Set());
  const selectAllQuotes = () => setSelectedQuotes(new Set(quoteOptions.map((q) => q.id)));
  const clearQuotes = () => setSelectedQuotes(new Set());

  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger asChild>
        <button className="flex items-center gap-2 rounded-full border border-[#1f2636] bg-[#0b0f17] px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:border-[#2e3a52] hover:text-white">
          Filters
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side="bottom"
          align="start"
          sideOffset={12}
          className="z-40 w-[420px] rounded-2xl border border-white/10 bg-[#0c111d]/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-md data-[state=delayed-open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=delayed-open]:fade-in data-[state=closed]:zoom-out-95 data-[state=delayed-open]:zoom-in-95"
        >
          <div className="flex items-center justify-between pb-3">
            <div className="space-y-1">
              <div className="text-[13px] font-semibold text-white">Filters</div>
              <div className="flex items-center gap-2 text-[11px] font-semibold text-white/60">
                {categoryTabs.map((tab) => (
                  <span
                    key={tab.id}
                    className={cn(
                      'cursor-default rounded-md px-2 py-1 transition',
                      tab.id === activeCategory ? 'bg-[#111829] text-white' : 'text-white/60',
                    )}
                  >
                    {tab.label}
                  </span>
                ))}
              </div>
            </div>
            <PopoverPrimitive.Close className="rounded-full p-1.5 text-white/60 hover:bg-white/5 hover:text-white">
              <XIcon className="h-4 w-4" />
            </PopoverPrimitive.Close>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-white/70">
              <span>Protocols</span>
              <div className="flex gap-3">
                <button className="text-[#5dd2ff] hover:underline" onClick={selectAllProtocols}>
                  Select All
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {protocolOptions.map((option) => {
                const active = selectedProtocols.has(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => toggleProtocol(option.id)}
                    className={cn(
                      'flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition',
                      active
                        ? 'border-transparent text-white'
                        : 'border-white/15 text-white/60 hover:border-white/30 hover:text-white',
                    )}
                    style={active ? { backgroundColor: `${option.color}2b`, color: '#fff', boxShadow: `0 0 0 1px ${option.color}40` } : undefined}
                  >
                    <span className="h-[8px] w-[8px] rounded-full" style={{ backgroundColor: option.color }} />
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold text-white/70 pt-1">
              <span>Quote Tokens</span>
              <div className="flex gap-3 text-[11px]">
                <button className="text-[#5dd2ff] hover:underline" onClick={clearQuotes}>
                  Unselect All
                </button>
                <button className="text-[#5dd2ff] hover:underline" onClick={selectAllQuotes}>
                  Select All
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {quoteOptions.map((option) => {
                const active = selectedQuotes.has(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => toggleQuote(option.id)}
                    className={cn(
                      'flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition',
                      active
                        ? 'border-transparent text-white'
                        : 'border-white/15 text-white/60 hover:border-white/30 hover:text-white',
                    )}
                    style={active ? { backgroundColor: `${option.color}26`, color: '#fff', boxShadow: `0 0 0 1px ${option.color}33` } : undefined}
                  >
                    <span className="h-[10px] w-[10px] rounded-full" style={{ backgroundColor: option.color }} />
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 text-[12px]">
              <input
                placeholder="keyword1, keyword2..."
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
              <input
                placeholder="keyword1, keyword2..."
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
            </div>

            <div className="flex items-center gap-2 text-[12px] font-semibold text-white/70">
              <button className="rounded-full border border-white/15 bg-[#0f1626] px-3 py-1 text-white">Audit</button>
              <button className="rounded-full border border-white/15 bg-[#0b111c] px-3 py-1 text-white/60 hover:text-white">
                Metrics
              </button>
              <button className="rounded-full border border-white/15 bg-[#0b111c] px-3 py-1 text-white/60 hover:text-white">
                Socials
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[12px] text-white/80">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border border-white/20 bg-transparent" />
                Dex Paid
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border border-white/20 bg-transparent" />
                CA ends in 'pump'
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[12px]">
              <input
                placeholder="Age min"
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
              <input
                placeholder="Age max"
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
              <input
                placeholder="Top 10 Holders % Min"
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
              <input
                placeholder="Top 10 Holders % Max"
                className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-white/80 outline-none focus:border-[#5dd2ff]"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 text-[12px]">
              <div className="flex gap-2">
                <button className="rounded-full bg-[#0f1626] px-3 py-2 text-white/80">Import</button>
                <button className="rounded-full bg-[#0f1626] px-3 py-2 text-white/80">Export</button>
              </div>
              <PopoverPrimitive.Close className="rounded-full bg-[#234bff] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#315cff] focus:outline-none">
                Apply All
              </PopoverPrimitive.Close>
            </div>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
