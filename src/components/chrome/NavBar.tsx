'use client';

import { BellIcon, ChartIcon, GridIcon, ListIcon, LockIcon, LogoMark, SearchIcon, SettingsIcon, StarIcon, WalletIcon, WalletIcon2} from '@/components/ui/icons';
import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const navItems = [
  { label: 'Discover' },
  { label: 'Pulse', active: true },
  { label: 'Trackers' },
  { label: 'Perpetuals' },
  { label: 'Yield' },
  { label: 'Vision' },
  { label: 'Portfolio' },
  { label: 'Rewards' },
];

export function NavBar() {
  return (
    <div className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-black/95 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 px-4 py-3 h-15 md:px-5">
        <div className="flex items-center gap-3">
          <AxiomWordmark />

          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.label}
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'flex flex-row h-[32px] text-nowrap px-[12px] xl:px-[14px] justify-center items-center rounded-[6px] text-[14px] font-medium',
                  item.active
                    ? 'text-[#2f52ff] bg-[#0b1226]/30'
                    : 'text-white/90 hover:bg-[#111827]/60 hover:text-[#bcd9ff]',
                  'hover:transition-[background-color,color] hover:duration-[135ms] hover:ease-in-out',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-1.5 md:gap-2">
          <div className="hidden min-w-[360px] items-center gap-2 rounded-full border border-[#1e2736] bg-gradient-to-b from-[#0f1622] to-[#07090d] px-3.5 py-2 text-[13px] text-white/75 shadow-none transition-colors duration-150 ease-in-out focus-within:border-[#4b74ff] md:flex">
            <SearchIcon className="h-[18px] w-[18px] opacity-80" />
            <input
              aria-label="Search by token or CA"
              placeholder="Search by token or CA..."
              className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-white/80 placeholder:text-white/45 focus:outline-none"
            />
            <div className="flex h-[24px] min-w-[28px] items-center justify-center rounded-full border border-[#32384a] bg-[#0e1220] px-2 text-[12px] font-semibold text-white/55 shadow-[0_1px_0_rgba(255,255,255,0.05),0_6px_16px_rgba(0,0,0,0.45)]">
              /
            </div>
          </div>

          <div className="hidden h-9 items-center gap-1.5 rounded-full border border-[#1b2434] bg-[#0c111a] px-3 text-xs font-semibold text-white md:flex">
            <Image src="/images/sol.svg" alt="Solana" width={14} height={14} className="h-3.5 w-3.5" />
            <p className="text-[10px]">SOL</p>
            <div className="text-white/60 text-[11px]">▾</div>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="min-w-[104px] rounded-lg bg-gradient-to-r from-[#3d6cff] to-[#5a86ff] px-4 py-2 text-[14px] font-semibold shadow-[0_8px_20px_rgba(61,108,255,0.18)] hover:from-[#4f7bff] hover:to-[#6aa0ff]"
          >
            Deposit
          </Button>

          <IconPill className="hover:bg-white/6">
            <Image src="/images/star.png" alt="Star" width={16} height={16} className="h-4 w-4" />
          </IconPill>
          <IconPill className="hover:bg-white/6">
            <Image src="/images/bell.png" alt="Notifications" width={16} height={16} className="h-4 w-4" />
          </IconPill>

          <div className="hidden h-9 items-center gap-2 rounded-full border border-[#262f42] bg-gradient-to-b from-[#0f1524] to-[#0b0f18] px-3 text-[12px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.32)] md:flex">
            <WalletIcon2 className="h-4 w-4 text-white" />
            <span className="h-4 w-px bg-white/6" />
            <div className="flex items-center gap-1 rounded-full border border-[#1f2b3e] bg-[#111829] px-2 py-0.5">
              <Image src="/images/sol.svg" alt="Solana" width={16} height={16} className="h-3.5 w-3.5" />
              <span className="text-[11px] font-semibold text-white">0</span>
            </div>
            <span className="h-4 w-px bg-white/6" />
            <div className="flex items-center gap-1 rounded-full border border-[#1f2b3e] bg-[#0f182a] px-2 py-0.5">
              <Image src="/images/usdc.svg" alt="USDC" width={16} height={16} className="h-3.5 w-3.5" />
              <span className="text-[11px] font-semibold text-white">0</span>
            </div>
            <div className="text-white/60 text-[11px]">▾</div>
          </div>

          <IconPill className="hover:bg-white/6">
            <Image src="/images/profile.png" alt="Profile" width={16} height={16} className="h-4 w-4" />
          </IconPill>
        </div>
      </div>

      <div className="flex items-center h-7 gap-4 border-t border-[#0f1620] px-4 py-1.5 md:px-5">
        <img src="/images/bell.svg" alt="Lock" className="h-4 w-4" />
        <Divider />
        <img src="/images/star.png" alt="Lock" className="h-4 w-4" />
        <img src="/images/chart.png" alt="Lock" className="h-4 w-4" />
        <Divider />
      </div>
    </div>
  );
}

function IconPill({ children, small, className }: { children: React.ReactNode; small?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full border border-[#1b2434] bg-[#0c111a] text-white transition-colors duration-150',
        small ? 'h-7 w-7' : 'h-8 w-8',
        className
      )}
    >
      {children}
    </div>
  );
}
function Divider() {
  return <span className="h-6 w-px bg-white/10" />;
}

function AxiomWordmark() {
  return (
    <div className="flex h-[21px] max-w-[140px] items-center gap-1 text-white" aria-label="AXIOM Pro">
      <LogoMark className="h-8 w-8 text-white" />

      {/* SVG wordmark shown on very large screens; keeps `currentColor` for easy theming */}
      <svg
        width="102"
        height="21"
        viewBox="0 0 103 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="max-w-[102px] hidden 2xl:block text-white"
        aria-hidden
      >
        <path d="M56.1914 18.3745V1.33447H59.7434L64.8074 15.3265L69.8714 1.33447H73.4234V18.3745H70.8314V5.89447L66.2474 18.3505H63.3674L58.7834 5.89447V18.3745H56.1914Z" fill="currentColor"></path>
        <path d="M45.9362 18.7584C40.9922 18.7584 37.9922 15.3984 37.9922 9.87844C37.9922 4.35844 40.9922 0.950439 45.9362 0.950439C50.9282 0.950439 53.9042 4.35844 53.9042 9.87844C53.9042 15.3984 50.9282 18.7584 45.9362 18.7584ZM45.9362 16.3824C49.2482 16.3824 51.2162 13.9824 51.2162 9.87844C51.2162 5.77444 49.2482 3.32644 45.9362 3.32644C42.6482 3.32644 40.6802 5.77444 40.6802 9.87844C40.6802 13.9824 42.6482 16.3824 45.9362 16.3824Z" fill="currentColor"></path>
        <path d="M33.1055 18.3745V1.33447H35.6975V18.3745H33.1055Z" fill="currentColor"></path>
        <path d="M16.9023 18.3745L22.5663 9.83047L16.9503 1.33447H19.9983L24.1983 7.81447L28.3263 1.33447H31.3503L25.7343 9.78247L31.4223 18.3745H28.3743L24.1503 11.7985L19.9263 18.3745H16.9023Z" fill="currentColor"></path>
        <path d="M0.980469 18.3745L7.12447 1.33447H10.4125L16.5565 18.3745H13.7965L12.2365 13.9345H5.27647L3.74047 18.3745H0.980469ZM6.09247 11.5825H11.4445L8.75647 3.80647L6.09247 11.5825Z" fill="currentColor"></path>
        <path d="M99.2929 18.6624C97.0311 18.6624 95.5703 16.9661 95.5703 14.3116C95.5703 11.6571 97.0311 9.96069 99.2929 9.96069C101.539 9.96069 103 11.6571 103 14.3116C103 16.9661 101.539 18.6624 99.2929 18.6624ZM99.2929 17.6729C100.926 17.6729 101.916 16.4006 101.916 14.3116C101.916 12.2225 100.926 10.9502 99.2929 10.9502C97.6437 10.9502 96.6541 12.2225 96.6541 14.3116C96.6541 16.4006 97.6437 17.6729 99.2929 17.6729Z" fill="currentColor"></path>
        <path d="M90.9961 18.4742V10.1494H91.8914L91.9385 11.7987C92.2684 10.6835 92.9438 10.1494 94.0276 10.1494H94.7501V11.1547H93.9962C92.7396 11.1547 92.0328 12.0186 92.0328 13.4008V18.4742H90.9961Z" fill="currentColor"></path>
        <path d="M81.2461 18.4741V7.32202H85.1572C87.6075 7.32202 89.0525 8.57859 89.0525 10.6519C89.0525 12.7253 87.6075 13.9818 85.1572 13.9818H82.3142V18.4741H81.2461ZM82.3142 12.9452H85.1572C86.9792 12.9452 87.9216 12.1441 87.9216 10.6519C87.9216 9.14405 86.9792 8.35869 85.1572 8.35869H82.3142V12.9452Z" fill="currentColor"></path>
      </svg>

      {/* Fallback textual wordmark for smaller screens */}
      <div className="flex items-baseline gap-1 2xl:hidden">
        <p className="text-[16px] font-semibold leading-none text-white">AXIOM</p>
        <p className="text-[13px] font-medium leading-none text-white/70">Pro</p>
      </div>
    </div>
  );
}
