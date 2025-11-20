'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils/cn';

type ModalProps = PropsWithChildren<{
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  description?: string;
  footer?: React.ReactNode;
}>;

export function Modal({
  title,
  description,
  children,
  open,
  onOpenChange,
  footer,
}: ModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity" />
        <DialogPrimitive.Content className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-[#0a1121] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)]',
        )}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogPrimitive.Title className="text-xl font-semibold text-white">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="mt-1 text-sm text-[var(--color-muted)]">
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close className="rounded-full border border-white/10 p-1 text-white/70 transition hover:border-white/40 hover:text-white">
              ✕
            </DialogPrimitive.Close>
          </div>
          <div className="mt-4 text-sm text-[var(--color-foreground)]">{children}</div>
          {footer ? <div className="mt-6">{footer}</div> : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
