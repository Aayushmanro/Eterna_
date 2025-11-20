'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  BarIcon,
  BellIcon,
  CompassIcon,
  ExchangeIcon,
  GridIcon,
  ListIcon,
  LogoMark,
  SearchIcon,
  SettingsIcon,
  StarIcon,
  WalletIcon,
  XIcon,
} from '@/components/ui/icons';
import Image from 'next/image';

export function FooterBar() {
  return (
    <div className="sticky bottom-0 z-30 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[#050910]/96 px-3 py-2 text-white backdrop-blur-md md:px-5">
      <div className="flex flex-wrap items-center gap-2.5 text-[12px] leading-none">
        <button
          type="button"
          className="flex h-6 items-center gap-1 rounded-[4px] bg-[#4c6dff]/20 px-2 text-[12px] font-semibold text-[#4c6dff] transition-colors duration-150 ease-in-out hover:bg-[#4c6dff]/25"
        >
          <Image src="/images/page.png" alt="Preset" width={16} height={16} className="h-4 w-4" />
          <span>PRESET 1</span>
        </button>

        

        <button
          type="button"
          className="group/wallets flex h-6 items-center gap-1.5 rounded-full border border-[#1b2434] bg-[#0c111a] px-2.5 text-[#dbe2f5] transition-colors duration-150 ease-in-out hover:bg-[#1b2434]/50"
        >
          <div className="flex items-center gap-1">
            <WalletIcon className="h-4 w-4 text-white/70 transition-colors duration-150 ease-in-out group-hover/wallets:text-white" />
            <span className="text-[12px] font-medium text-white/80 transition-colors duration-150 ease-in-out group-hover/wallets:text-white">
              1
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src="/images/sol-fill.svg" alt="SOL" width={14} height={14} className="h-3.5 w-3.5" />
            <span className="text-[12px] font-medium text-white/75">0</span>
          </div>
          <div className="text-[12px] text-white/70 transition-colors duration-150 ease-in-out group-hover/wallets:text-white">
            ▾
          </div>
        </button>

        {/* <div className="flex items-center gap-1.5 rounded-full border border-[#111827] bg-[#0b121f] px-3 py-1.5 text-[12px] font-semibold">
          <ListIcon className="h-5 w-5 text-[#7cc4ff]" />
          <span className="text-white/85">1</span>
          <MiniStack />
          <span className="text-white/75">0</span>
        </div> */}

        <Divider />
        <button
          type="button"
          className="flex h-6 items-center justify-center rounded-[4px] p-1 text-white/70 transition-colors duration-150 ease-in-out hover:bg-white/10 hover:text-white"
        >
          <SettingsIcon className="h-4 w-4" />
        </button>

        <FooterLink label="Wallet" icon={<WalletIcon className="h-4 w-4" />} />
        <FooterLink label="Twitter" icon={<XIcon className="h-4 w-4" />} />
        <FooterLink label="Discover" icon={<CompassIcon className="h-4 w-4" />} />
        <FooterLink label="Pulse" icon={<Image src="/images/pulse.png" alt="Pulse" width={16} height={16} className="h-4 w-4" />} />
        <FooterLink label="PnL" icon={<Image src="/images/bar.png" alt="PnL" width={16} height={16} className="h-4 w-4" />} />

        {/* Currency Display Section */}
        <Divider />
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1">
            <img src="/images/btc.svg" alt="btc" width={14} height={14} className="h-4 w-4" />
            <span className="text-[12px] font-semibold font-yellow">$916K</span>
          </div>
          <div className="flex items-center gap-1">
            <img src="/images/eth.svg" alt="eth" width={14} height={14} className="h-4 w-4" />
            <span className="text-[12px] font-semibold text-white">$3000</span>
          </div>
          <div className="flex items-center gap-1">
            <img src="/images/sol.svg" alt="sol" width={14} height={14} className="h-4 w-4" />
            <span className="text-[12px] font-semibold text-white">$M07</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-white/70">
        <div className="flex h-[32px] items-center gap-1.5 rounded-full border border-[#1f1b2c] bg-[#120f1f] px-2.5 text-[12px] font-semibold text-[#b5b4ff] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
          {/* <MiniBadgeStrip /> */}
        </div>
        <div className="flex h-[32px] items-center gap-2 rounded-lg border border-[#2a3b55] bg-gradient-to-r from-[#0f1626] to-[#111c2e] px-3 text-[12px] font-semibold text-[#5ce0c2] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
          $132.12
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-[32px] items-center gap-1.5 rounded-lg border border-[#2a3b55] bg-[#0f1626] px-2.5 text-[12px] font-semibold text-white/70">
            <Image src="/images/pump.png" alt="Pump" width={16} height={16} className="h-4 w-4" />
            <span>1.5K</span>
          </div>
          <div className="flex h-[32px] items-center gap-1.5 rounded-lg border border-[#2a3b55] bg-[#0f1626] px-2.5 text-[12px] font-semibold text-white/70">
            <Image src="/images/doller.png" alt="Dollar" width={16} height={16} className="h-4 w-4" />
            <span>542</span>
          </div>
        </div>
        <Badge variant="neutral" className="flex h-[32px] items-center gap-1.5 rounded-lg border border-[#124232] bg-[#0c1f18] px-2.5 text-[12px] font-semibold text-[#39c488]">
          <span className="h-[7px] w-[7px] rounded-full bg-[#39c488] shadow-[0_0_0_4px_rgba(57,196,136,0.2)]" />
          Connection is stable
        </Badge>
        <Badge variant="neutral" className="flex h-[32px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0f1626] px-2.5 text-[12px] font-semibold text-white">
          GLOBAL
          <span className="text-white/60">▾</span>
        </Badge>
        <Divider />
        <div className="flex items-center gap-2 text-white/70">
          <BarIcon className="h-5 w-5" />
          <BellIcon className="h-5 w-5" />
          <XIcon className="h-5 w-5" />
          <ExchangeIcon className="h-5 w-5" />
          <GridIcon className="h-5 w-5" />
          <ListIcon className="h-5 w-5" />
          <div className="flex h-[32px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0f1626] px-2.5 text-[12px] font-semibold">
            <LogoMark className="h-4 w-4" />
            Docs
          </div>
        </div>
      </div>
    </div>
  );
}

function FooterLink({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="relative flex items-center gap-2 rounded-md px-2 pr-3 py-1 text-[12px] font-semibold text-white/80">
      <span className="absolute -top-1 right-1 h-2 w-2 rounded-full bg-[#ff6fa5] shadow-[0_0_0_3px_rgba(255,111,165,0.16)]" />
      {icon}
      {label}
    </div>
  );
}

function Divider() {
  return <span className="h-6 w-px bg-white/10" />;
}

function MiniStack() {
  return (
    <span className="flex items-center gap-0.5 rounded-sm border border-[#1f2a3f] bg-[#0f1626] px-1 py-px">
      <span className="h-2.5 w-1 rounded-sm bg-[#5cc8ff]" />
      <span className="h-2.5 w-1 rounded-sm bg-[#7f8fff]" />
      <span className="h-2.5 w-1 rounded-sm bg-[#f5ad62]" />
    </span>
  );
}

function MiniBadgeStrip() {
  return (
    <div className="flex items-center gap-1">
      <BadgeDot color="#78f3c4" />
      <BadgeDot color="#6dd3ff" />
      <BadgeDot color="#f6a05b" />
    </div>
  );
}

function BadgeDot({ color }: { color: string }) {
  return (
    <span
      className="h-3.5 w-3.5 rounded-full border border-white/15"
      style={{ background: color, boxShadow: `0 0 0 4px ${color}1f` }}
    />
  );
}
