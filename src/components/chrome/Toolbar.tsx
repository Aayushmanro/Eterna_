'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ChartIcon,
  GridIcon,
  InfoIcon,
  ListIcon,
  SettingsIcon,
  StarIcon,
} from '@/components/ui/icons';
import Image from 'next/image';

export function Toolbar() {
  return (
    <div className="flex flex-col gap-1 bg-black px-2 pb-3 pt-2 md:px-1">

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <span className="text-[20px] font-semibold text-white leading-none">Pulse</span>
          <TokenBubble src="/images/sol.svg" alt="Solana" />
          <TokenBubble src="/images/bnb.svg" alt="Binance" />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12px] text-white/75">
          <IconPill>
            <InfoIcon className="h-5 w-5" />
          </IconPill>
          <Button
            variant="ghost"
            size="sm"
            className="flex h-11 items-center gap-3 rounded-full border border-[#3a3f4e] bg-[#252934] px-5 text-[16px] font-semibold text-white"
          >
            <ListIcon className="h-5 w-5" />
            Display
            <span className="text-white/80">▾</span>
          </Button>
          <IconPill>
            <BookmarkIcon className="h-5 w-5" />
          </IconPill>
          <IconPill>
            <TableIcon className="h-5 w-5" />
          </IconPill>
          <IconPill>
            <SpeakerIcon className="h-5 w-5" />
          </IconPill>
          <IconPill>
            <TargetIcon className="h-5 w-5" />
          </IconPill>
          <IconPill>
            <SettingsIcon className="h-5 w-5" />
          </IconPill>
          <div className="flex h-11 items-center gap-3 rounded-full border border-[#3a3f4e] bg-[#11141d] px-5 text-[13px] font-semibold text-white">
            <WalletIcon className="h-5 w-5 text-[#dbe2f5]" />
            <span className="text-[15px] text-[#dbe2f5]">1</span>
            <div className="flex items-center gap-[3px]">
              <div className="h-4 w-1 rounded-sm bg-[#5cc8ff]" />
              <div className="h-4 w-1 rounded-sm bg-[#7f8fff]" />
            </div>
            <span className="text-[15px] text-white/75">0</span>
            <div className="text-white/75 text-[13px]">▾</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#141a24] bg-[#0c101a] text-white/70">
      {children}
    </div>
  );
}

function IconPill({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3a3f4e] bg-[#11141d] text-[#dbe2f5]">
      {children}
    </div>
  );
}

function TokenBubble({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a1f2b] bg-[#0c1018] shadow-[0_6px_16px_rgba(0,0,0,0.38)]">
      <Image src={src} alt={alt} width={24} height={24} className="h-6 w-6" />
    </div>
  );
}

function Divider() {
  return <span className="h-6 w-px bg-[#1b1f2d]" />;
}

function BookmarkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4.5L6 21Z" />
    </svg>
  );
}

function TableIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M4 10h16M10 19V5" />
    </svg>
  );
}

function SpeakerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
      <path d="M16 10.5a3.5 3.5 0 0 1 0 3" />
      <path d="M18.5 9a6 6 0 0 1 0 6" />
    </svg>
  );
}

function TargetIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5V3M12 21v-2M5 12H3M21 12h-2" />
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M17 6V4H7v2" />
      <circle cx="17" cy="13" r="1" />
    </svg>
  );
}
