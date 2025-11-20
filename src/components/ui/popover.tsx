'use client';

import * as PopoverPrimitive from '@radix-ui/react-popover';
import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils/cn';

type PopoverProps = PropsWithChildren<{
  trigger: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}>;

export function Popover({
  trigger,
  children,
  align = 'start',
  side = 'bottom',
  className,
}: PopoverProps) {
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={side}
          align={align}
          sideOffset={10}
          className={cn(
            'z-40 w-72 rounded-2xl border border-white/10 bg-[#0c1427] p-4 shadow-2xl shadow-black/50',
            className,
          )}
        >
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
