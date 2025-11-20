import { cn } from '@/lib/utils/cn';

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('shimmer rounded-md bg-white/5', className)} />;
}
