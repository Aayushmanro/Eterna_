import Image from 'next/image';
type IconProps = {
  className?: string;
};

export function ArrowUpDownIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M7 3v18m0 0-3-3m3 3 3-3M17 21V3m0 0-3 3m3-3 3 3" />
    </svg>
  );
}

export function SparkleIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="m12 3 1.9 4.6L18 9.5l-4.1 1.7L12 16l-1.9-4.8L6 9.5l4.1-.9z" />
      <path d="M5 19h2m10 0h2M12 21v-2" />
    </svg>
  );
}

export function InfoIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}

export function ChevronRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function ExternalIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M14 3h7v7" />
      <path d="M21 3 10 14" />
      <path d="M5 5h5M5 5v14h14v-5" />
    </svg>
  );
}

export function LogoMark({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_88_28967)">
        <path d="M24.1384 17.3876H11.8623L18.0001 7.00012L24.1384 17.3876Z" fill="currentColor" />
        <path d="M31 29.0003L5 29.0003L9.96764 20.5933L26.0324 20.5933L31 29.0003Z" fill="currentColor" />
      </g>
      <defs>
        <clipPath id="clip0_88_28967">
          <rect width="26" height="22" fill="white" transform="translate(5 7)" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <Image
      className={className}
      src="/images/star.png"
      alt="star"
      width={24}
      height={24}
      priority
      style={{ width: '1em', height: '1em', objectFit: 'contain' }}
    />
  );
}
export function Bitcoin({ className }: IconProps) {
  return (
    <Image
      className={className}
      src="/images/btc.svg"
      alt="star"
      width={24}
      height={24}
      priority
      style={{ width: '1em', height: '1em', objectFit: 'contain' }}
    />
  );
}
export function Eth({ className }: IconProps) {
  return (
    <Image
      className={className}
      src="/images/eth.svg"
      alt="star"
      width={24}
      height={24}
      priority
      style={{ width: '1em', height: '1em', objectFit: 'contain' }}
    />
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/bell.png"
        alt="bell"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/search.png"
        alt="search"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function GridIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/database.png"
        alt="grid"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function ListIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/page.png"
        alt="list"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function TagIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M3 10V3h7l11 11-7 7L3 10Z" />
      <circle cx="8" cy="8" r="1.5" />
    </svg>
  );
}

export function SettingsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
    >
      <path d="M3.33946 17.0002C2.90721 16.2515 2.58277 15.4702 2.36133 14.6741C3.3338 14.1779 3.99972 13.1668 3.99972 12.0002C3.99972 10.8345 3.3348 9.824 2.36353 9.32741C2.81025 7.71651 3.65857 6.21627 4.86474 4.99001C5.7807 5.58416 6.98935 5.65534 7.99972 5.072C9.01009 4.48866 9.55277 3.40635 9.4962 2.31604C11.1613 1.8846 12.8847 1.90004 14.5031 2.31862C14.4475 3.40806 14.9901 4.48912 15.9997 5.072C17.0101 5.65532 18.2187 5.58416 19.1346 4.99007C19.7133 5.57986 20.2277 6.25151 20.66 7.00021C21.0922 7.7489 21.4167 8.53025 21.6381 9.32628C20.6656 9.82247 19.9997 10.8336 19.9997 12.0002C19.9997 13.166 20.6646 14.1764 21.6359 14.673C21.1892 16.2839 20.3409 17.7841 19.1347 19.0104C18.2187 18.4163 17.0101 18.3451 15.9997 18.9284C14.9893 19.5117 14.4467 20.5941 14.5032 21.6844C12.8382 22.1158 11.1148 22.1004 9.49633 21.6818C9.55191 20.5923 9.00929 19.5113 7.99972 18.9284C6.98938 18.3451 5.78079 18.4162 4.86484 19.0103C4.28617 18.4205 3.77172 17.7489 3.33946 17.0002ZM8.99972 17.1964C10.0911 17.8265 10.8749 18.8227 11.2503 19.9659C11.7486 20.0133 12.2502 20.014 12.7486 19.9675C13.1238 18.8237 13.9078 17.8268 14.9997 17.1964C16.0916 16.5659 17.347 16.3855 18.5252 16.6324C18.8146 16.224 19.0648 15.7892 19.2729 15.334C18.4706 14.4373 17.9997 13.2604 17.9997 12.0002C17.9997 10.74 18.4706 9.5632 19.2729 8.6665C19.1688 8.4405 19.0538 8.21822 18.9279 8.00021C18.802 7.78219 18.667 7.57148 18.5233 7.36842C17.3457 7.61476 16.0911 7.43414 14.9997 6.80405C13.9083 6.17395 13.1246 5.17768 12.7491 4.03455C12.2509 3.98714 11.7492 3.98646 11.2509 4.03292C10.8756 5.17671 10.0916 6.17364 8.99972 6.80405C7.9078 7.43447 6.65245 7.61494 5.47428 7.36803C5.18485 7.77641 4.93463 8.21117 4.72656 8.66637C5.52881 9.56311 5.99972 10.74 5.99972 12.0002C5.99972 13.2604 5.52883 14.4372 4.72656 15.3339C4.83067 15.5599 4.94564 15.7822 5.07152 16.0002C5.19739 16.2182 5.3324 16.4289 5.47612 16.632C6.65377 16.3857 7.90838 16.5663 8.99972 17.1964ZM11.9997 15.0002C10.3429 15.0002 8.99972 13.6571 8.99972 12.0002C8.99972 10.3434 10.3429 9.00021 11.9997 9.00021C13.6566 9.00021 14.9997 10.3434 14.9997 12.0002C14.9997 13.6571 13.6566 15.0002 11.9997 15.0002ZM11.9997 13.0002C12.552 13.0002 12.9997 12.5525 12.9997 12.0002C12.9997 11.4479 12.552 11.0002 11.9997 11.0002C11.4474 11.0002 10.9997 11.4479 10.9997 12.0002C10.9997 12.5525 11.4474 13.0002 11.9997 13.0002Z" />
    </svg>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/chart.png"
        alt="chart"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
export function PulseIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/pulse.png"
        alt="chart"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function WalletIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/wallet.png"
        alt="wallet"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
export function WalletIcon2({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/wal2.png"
        alt="wallet"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
export function XIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/x.png"
        alt="X"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function CompassIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/compass.png"
        alt="compass"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function ExchangeIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/exchange.png"
        alt="exchange"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

export function BarIcon({ className }: IconProps) {
  return (
    <div className={className} style={{ position: 'relative', width: '1em', height: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        src="/images/bar.png"
        alt="bar"
        width={24}
        height={24}
        priority
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
