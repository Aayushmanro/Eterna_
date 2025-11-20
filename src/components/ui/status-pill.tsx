import { RiskLevel } from '@/lib/types/token';
import { cn } from '@/lib/utils/cn';

type StatusPillProps = {
  label: string;
  tone?: 'accent' | 'muted' | 'success' | 'danger';
  risk?: RiskLevel;
};

export function StatusPill({ label, tone = 'accent', risk }: StatusPillProps) {
  const toneColor =
    tone === 'success'
      ? 'bg-[var(--color-success)]/15 text-[var(--color-success)]'
      : tone === 'danger'
        ? 'bg-[var(--color-danger)]/15 text-[var(--color-danger)]'
        : tone === 'muted'
          ? 'bg-white/5 text-white/70'
          : 'bg-[var(--color-accent)]/15 text-[var(--color-accent-strong)]';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide',
        toneColor,
      )}
    >
      {risk ? `${risk} risk` : label}
    </span>
  );
}
