import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils/cn';

type BadgeVariant = 'neutral' | 'accent' | 'success' | 'danger' | 'outline';

type BadgeProps = PropsWithChildren<{
  variant?: BadgeVariant;
  className?: string;
}>;

const badgeStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-white/5 text-[var(--color-foreground)] border border-white/5',
  accent: 'bg-[var(--color-accent)]/20 text-[var(--color-accent)] border border-[var(--color-accent)]/40',
  success: 'bg-[var(--color-success)]/10 text-[var(--color-success)] border border-[var(--color-success)]/40',
  danger: 'bg-[var(--color-danger)]/10 text-[var(--color-danger)] border border-[var(--color-danger)]/40',
  outline: 'border border-white/15 text-[var(--color-foreground)]',
};

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide',
        badgeStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
