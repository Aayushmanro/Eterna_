'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

type Badge = { label: string; value?: string };
type FlashConfig = {
  primaryStat?: string;
  badges?: Partial<Record<string, string>>;
};

export type CardProps = {
  avatarUrl?: string;
  handle?: string;
  fullName?: string;
  shortId?: string;
  primaryStat?: string;
  proCount?: number;
  traderCount?: number;
  trophyCount?: number;
  crownProgress?: string;
  badges?: Badge[];
  flashes?: FlashConfig;
};

const DEFAULT_AVATAR = '/mnt/data/2d8b79e3-886f-426c-a932-8a0c767b9a05.png';

const IconSlot = ({ size = 18 }: { size?: number }) => (
  <span
    aria-hidden
    className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/30"
    style={{ width: size, height: size }}
  />
);

const StatPill = ({ label, value, flashClass }: Badge & { flashClass?: string }) => {
  const numeric = value ? Number.parseFloat(value.replace(/[^0-9.-]/g, '')) : 0;
  const negative = Number.isFinite(numeric) && numeric < 0;
  const pillBase = negative ? 'border-[#3a1f24] bg-[#1a0f14]' : 'border-[#1e3b30] bg-[#0f1916]';
  const tone = negative ? 'text-[#ff7c8d]' : 'text-[#25e2a5]';

  return (
    <div
      className={cn(
        'flex items-center gap-[8px] rounded-full px-[10px] py-[5px] text-[12px]',
        pillBase,
        flashClass && ['rounded-[10px]', flashClass],
      )}
    >
      <span className={`font-semibold leading-none ${tone}`}>{label}</span>
      {value ? (
        <span className={`text-[11px] font-medium leading-none ${negative ? 'text-[#ff9ca8]' : 'text-[#c7d3e5]'}`}>
          {value}
        </span>
      ) : null}
    </div>
  );
};

export function TokenCardSample(props: CardProps) {
  return <IndividualCard {...props} />;
}

export default function IndividualCard({
  avatarUrl = DEFAULT_AVATAR,
  handle = 'slay',
  fullName = 'slaygirlysol',
  shortId = '8yYK...pump',
  primaryStat = '25s',
  proCount = 0,
  traderCount = 0,
  trophyCount = 0,
  crownProgress = '0/4',
  badges = [
    { label: 'Q', value: '6%' },
    { label: 'DS', value: '3mo' },
    { label: 'Smo', value: '3%' },
    { label: 'O', value: '0%' },
    { label: 'A', value: '0%' },
  ],
  flashes,
}: CardProps) {
  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(shortId);
    } catch {
      // ignore copy failures
    }
  };

  const [marketCapBadge, secondaryBadge, ...restBadges] = badges;
  const primaryBadgesForRow = secondaryBadge ? [secondaryBadge, ...restBadges] : restBadges;
  const metricBadges = primaryBadgesForRow.length ? primaryBadgesForRow : badges.slice(0, 3);
  const txFillPercent = traderCount === 0 ? 12 : Math.min(100, traderCount * 5);
  const badgeFlashes = flashes?.badges ?? {};
  const primaryFlash = flashes?.primaryStat;
  const prioritizedBadges = metricBadges
    .map((badge, index) => ({ ...badge, _order: index }))
    .sort((a, b) => {
      const aHot = badgeFlashes[a.label] ? 0 : 1;
      const bHot = badgeFlashes[b.label] ? 0 : 1;
      if (aHot !== bHot) return aHot - bHot;
      return a._order - b._order;
    });

  return (
    <div className="flex w-full items-center gap-3 rounded-[14px] border border-[#161c27] bg-[#0b1018] px-3 py-[10px] shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
      <div className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[10px] border border-[#1c2432] bg-[#0f141d] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
        <img
          alt={fullName}
          loading="eager"
          width={58}
          height={58}
          decoding="async"
          className="h-full w-full object-cover"
          src={avatarUrl ?? DEFAULT_AVATAR}
          style={{ color: 'transparent', objectFit: 'cover' }}
        />
        <div className="absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#0b1018] bg-[#23d5a8] shadow-[0_6px_16px_rgba(0,0,0,0.5)]">
          <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full border border-white/20 bg-[#0b1018] text-[10px] font-semibold text-white/50">
            P
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-[8px]">
              <span className="truncate text-[15px] font-semibold uppercase tracking-[0.04em] text-white">{handle}</span>
              <span className="truncate text-[13px] text-[#95a4b9]">{fullName}</span>
              <IconSlot size={16} />
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end text-right leading-tight">
            <div className="flex items-center gap-[6px] text-[12px] uppercase tracking-[0.08em] text-[#8da5c5]">
              <span>MC</span>
              <span
                className={cn(
                  'text-[14px] font-semibold text-[#4eb2ff]',
                  badgeFlashes[marketCapBadge?.label ?? ''] && ['rounded px-1', badgeFlashes[marketCapBadge?.label ?? '']],
                )}
              >
                {marketCapBadge?.value ?? '$0'}
              </span>
            </div>
            <div className="flex items-center gap-[6px] text-[13px] font-semibold text-[#5de4b0]">
              <span className="inline-flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#123a2c] text-[10px] text-[#5de4b0]">
                ▼
              </span>
              <span
                className={cn(
                  badgeFlashes[secondaryBadge?.label ?? ''] && [
                    'inline-flex rounded px-1',
                    badgeFlashes[secondaryBadge?.label ?? ''],
                  ],
                )}
              >
                {secondaryBadge?.value ?? '$0'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#9aa8bd]">
          <span
            className={cn(
              'text-[13px] font-semibold text-[#1fe3a4]',
              primaryFlash && ['inline-flex rounded px-1', primaryFlash],
            )}
          >
            {primaryStat}
          </span>

          <div className="flex items-center gap-[8px] text-[#bac7d7]">
            {Array.from({ length: 4 }).map((_, idx) => (
              <IconSlot key={`quick-icon-${idx}`} />
            ))}
          </div>

          <div className="flex items-center gap-[6px] text-white">
            <IconSlot size={18} />
            <span className="text-[12px] font-semibold">{proCount}</span>
          </div>

          <div className="flex items-center gap-[6px] text-white">
            <IconSlot size={18} />
            <span className="text-[12px] font-semibold">{traderCount}</span>
          </div>

          <div className="flex items-center gap-[6px] text-white">
            <IconSlot size={18} />
            <span className="text-[12px] font-semibold">{trophyCount}</span>
          </div>

          <div className="flex items-center gap-[6px] text-white">
            <IconSlot size={18} />
            <span className="text-[12px] font-semibold">{crownProgress}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-[6px] rounded-full border border-white/5 bg-white/5 px-[10px] py-[6px] text-[12px] font-medium text-[#7f8ba5] transition hover:text-white"
            title="Copy short id"
          >
            <IconSlot size={16} />
            <span className="truncate">{shortId}</span>
          </button>

          <div className="flex flex-wrap items-center gap-[8px]">
            {prioritizedBadges.map((badge) => (
              <StatPill
                key={`${badge.label}-${badge.value ?? 'value'}`}
                label={badge.label}
                value={badge.value}
                flashClass={badgeFlashes[badge.label]}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-[10px]">
        <div className="flex items-center gap-[8px] text-[12px] text-[#9fb1ca]">
          <span className="tracking-[0.04em]">F =</span>
          <span
            className={cn(
              'text-[13px] font-semibold text-white',
              badgeFlashes[secondaryBadge?.label ?? ''] && [
                'inline-flex rounded px-1',
                badgeFlashes[secondaryBadge?.label ?? ''],
              ],
            )}
          >
            {secondaryBadge?.value ?? '0.00'}
          </span>
          <div className="relative h-[2px] w-[72px] overflow-hidden rounded-full bg-[#1c2533]">
            <span
              className="absolute inset-y-0 left-0 bg-[#b9c2d8]"
              style={{ width: `${txFillPercent}%` }}
            />
          </div>
          <span className="tracking-[0.02em] text-[#c0cee4]">TX {Math.max(0, traderCount)}</span>
        </div>

        <button className="group inline-flex items-center gap-[10px] rounded-full bg-[#1f6bff] px-[14px] py-[9px] text-[13px] font-semibold text-white shadow-[0_12px_35px_rgba(31,107,255,0.35)] transition hover:bg-[#3a82ff]">
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/20 text-[12px] font-bold text-white group-hover:bg-white/30">
            ⚡
          </span>
          <span>0 SOL</span>
        </button>
      </div>
    </div>
  );
}
