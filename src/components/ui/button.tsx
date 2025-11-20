import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

type ButtonVariant = 'primary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  'inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-strong)]';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent-strong)] text-[#041026] hover:bg-[#5fc4ff] shadow-[0_10px_40px_rgba(64,181,254,0.25)]',
  ghost:
    'bg-transparent text-[var(--color-foreground)] hover:bg-white/5 border border-[color-mix(in_srgb,var(--color-border)_70%,transparent)]',
  outline:
    'border border-white/10 text-[var(--color-foreground)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'text-xs px-3 py-1.5 gap-2',
  md: 'text-sm px-4 py-2 gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
