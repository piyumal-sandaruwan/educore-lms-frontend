import { ChevronDown } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface AccordionItemProps {
  title: string;
  meta?: string;
  description?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function AccordionItem({
  title,
  meta,
  description,
  defaultOpen = false,
  children,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-200 last:border-b-0 dark:border-slate-800">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:hover:bg-slate-800/50 cursor-pointer"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {title}
            </h3>
            {meta && (
              <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                {meta}
              </span>
            )}
          </div>
          {description && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>
      {isOpen && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800/70 dark:bg-slate-950/40">
          {children}
        </div>
      )}
    </div>
  );
}
