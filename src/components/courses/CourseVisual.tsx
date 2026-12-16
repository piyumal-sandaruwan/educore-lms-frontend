import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import type { CourseDto, InstructorDto } from '@/src/types/lms';

interface CourseVisualProps {
  course: Pick<
    CourseDto,
    'title' | 'code' | 'categoryName' | 'level' | 'durationHours' | 'priceUsd' | 'isFeatured' | 'visualPattern'
  >;
  instructor?: Pick<InstructorDto, 'fullName' | 'avatarUrl' | 'initials'>;
  compact?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

function BackgroundGeometry({
  pattern,
  isPrimary,
}: {
  pattern: CourseDto['visualPattern'];
  isPrimary: boolean;
}) {
  const strokeClass = isPrimary
    ? 'stroke-white/15'
    : 'stroke-blue-600/12 dark:stroke-blue-400/15';

  if (pattern === 'cloud' || pattern === 'devops') {
    return (
      <svg
        viewBox="0 0 240 160"
        className="pointer-events-none absolute right-2 top-1 h-full w-3/4"
        aria-hidden="true"
      >
        <g fill="none" strokeWidth="1.5" className={strokeClass}>
          <circle cx="145" cy="78" r="54" />
          <circle cx="145" cy="78" r="30" />
          <line x1="91" y1="78" x2="199" y2="78" />
          <line x1="145" y1="24" x2="145" y2="132" />
        </g>
      </svg>
    );
  }

  if (pattern === 'security') {
    return (
      <svg
        viewBox="0 0 240 160"
        className="pointer-events-none absolute right-2 top-1 h-full w-3/4"
        aria-hidden="true"
      >
        <g fill="none" strokeWidth="1.5" className={strokeClass}>
          <rect x="92" y="26" width="110" height="106" rx="12" />
          <path d="M147 44 L178 58 V84 C178 103 165 117 147 124 C129 117 116 103 116 84 V58 L147 44 Z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 160"
      className="pointer-events-none absolute right-2 top-1 h-full w-3/4"
      aria-hidden="true"
    >
      <g fill="none" strokeWidth="1.5" className={strokeClass}>
        <rect x="86" y="28" width="112" height="96" rx="10" />
        <line x1="86" y1="54" x2="198" y2="54" />
        <line x1="122" y1="28" x2="122" y2="124" />
        <line x1="160" y1="28" x2="160" y2="124" />
        <line x1="86" y1="88" x2="198" y2="88" />
      </g>
    </svg>
  );
}

export function CourseVisual({
  course,
  instructor,
  compact = false,
  size = 'md',
  className,
}: CourseVisualProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const isPrimaryBlue = course.isFeatured && course.priceUsd === 0;
  const lastName =
    instructor?.fullName?.split(' ').slice(-1)[0]?.toUpperCase() ?? 'FACULTY';

  const bannerHeight =
    size === 'sm' ? 'h-28 p-3' : compact ? 'h-32 p-3.5' : 'h-36 p-4';

  return (
    <div
      className={cn(
        'relative flex w-full flex-col justify-between overflow-hidden select-none',
        bannerHeight,
        isPrimaryBlue
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white'
          : 'bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200/70 text-zinc-900 dark:from-zinc-900 dark:via-zinc-800/90 dark:to-zinc-900 dark:text-zinc-50',
        className
      )}
    >
      <BackgroundGeometry pattern={course.visualPattern} isPrimary={isPrimaryBlue} />

      {/* Top Row: Track Tag + Stamp + Price Tag */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            'font-mono-tabular text-[10px] font-semibold tracking-wider uppercase',
            isPrimaryBlue
              ? 'text-blue-100'
              : 'text-zinc-500 dark:text-zinc-400'
          )}
        >
          {course.level === 'Beginner' ? 'Foundation' : 'Platform'}
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'hidden sm:inline-block -rotate-3 rounded border px-1.5 py-0.5 font-mono-tabular text-[9px] font-bold tracking-wider uppercase shadow-2xs',
              isPrimaryBlue
                ? 'border-white/30 bg-white text-blue-700'
                : 'border-blue-200 bg-white text-blue-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-blue-300'
            )}
          >
            {course.code}
          </span>

          <span
            className={cn(
              'rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase',
              course.priceUsd === 0
                ? isPrimaryBlue
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                : isPrimaryBlue
                ? 'bg-white/15 text-white'
                : 'bg-white/90 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
            )}
          >
            {course.priceUsd === 0 ? 'Free' : `$${course.priceUsd}`}
          </span>
        </div>
      </div>

      {/* Middle Row: Bold Title + Instructor Portrait */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'line-clamp-2 font-bold uppercase tracking-tight',
              compact ? 'text-sm leading-tight' : 'text-[15px] leading-tight'
            )}
          >
            {course.title}
          </p>
        </div>

        {instructor && (
          <div
            className={cn(
              'shrink-0 overflow-hidden rounded-full border-2 shadow-xs',
              compact ? 'h-10 w-10' : 'h-12 w-12',
              isPrimaryBlue
                ? 'border-white/40 bg-blue-800'
                : 'border-white bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800'
            )}
          >
            {instructor.avatarUrl && !avatarFailed ? (
              <img
                src={instructor.avatarUrl}
                alt={instructor.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className={cn(
                  'flex h-full w-full items-center justify-center text-xs font-bold',
                  isPrimaryBlue
                    ? 'bg-blue-900/60 text-white'
                    : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-100'
                )}
              >
                {instructor.initials}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Stamp */}
      <div
        className={cn(
          'relative z-10 font-mono-tabular text-[10px] font-medium tracking-wider uppercase',
          isPrimaryBlue
            ? 'text-blue-100/90'
            : 'text-zinc-500 dark:text-zinc-400'
        )}
      >
        {lastName} · {course.durationHours}H
      </div>
    </div>
  );
}
