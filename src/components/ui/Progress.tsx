import type { HTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
}

export function Progress({ value, className, ...props }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cn(
        'h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800',
        className
      )}
      {...props}
    >
      <div
        className="h-full rounded-full bg-blue-600 transition-[width] duration-300 dark:bg-blue-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
