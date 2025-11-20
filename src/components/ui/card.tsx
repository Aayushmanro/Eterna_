import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils/cn';

type CardProps = PropsWithChildren<{
  className?: string;
  padded?: boolean;
}>;

export function Card({ children, className, padded = true }: CardProps) {
  return (
    <div
      className={cn(
        'glass backdrop-blur-card rounded-3xl border border-white/5 shadow-[0_25px_80px_rgba(0,0,0,0.35)]',
        padded ? 'p-5 md:p-6' : '',
        className,
      )}
    >
      {children}
    </div>
  );
}
