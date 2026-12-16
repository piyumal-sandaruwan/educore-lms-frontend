import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import type { CourseDto } from '@/src/types/lms';

interface CourseVisualProps {
  course: Pick<CourseDto, 'title' | 'code' | 'categoryName' | 'coverImageUrl' | 'visualPattern'>;
  className?: string;
}

function TechnicalBlueprintSvg({
  pattern,
  code,
}: {
  pattern: CourseDto['visualPattern'];
  code: string;
}) {
  if (pattern === 'network') {
    return (
      <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${code}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${code})`} />
        <g stroke="currentColor" strokeWidth="1.5" fill="none" className="text-blue-600/70 dark:text-blue-400/70">
          <line x1="90" y1="68" x2="200" y2="112" />
          <line x1="310" y1="68" x2="200" y2="112" />
          <line x1="90" y1="162" x2="200" y2="112" />
          <line x1="310" y1="162" x2="200" y2="112" />
          <line x1="90" y1="68" x2="310" y2="68" strokeDasharray="4 4" />
        </g>
        <g className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-400" strokeWidth="2">
          <rect x="176" y="92" width="48" height="40" rx="6" />
          <circle cx="90" cy="68" r="14" />
          <circle cx="310" cy="68" r="14" />
          <circle cx="90" cy="162" r="14" />
          <circle cx="310" cy="162" r="14" />
        </g>
        <text x="200" y="116" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-mono font-semibold">
          CORE
        </text>
      </svg>
    );
  }

  if (pattern === 'devops' || pattern === 'cloud') {
    return (
      <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${code}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${code})`} />
        <g className="stroke-indigo-600/70 dark:stroke-indigo-400/70" strokeWidth="1.5" fill="none">
          <rect x="64" y="48" width="272" height="130" rx="8" strokeDasharray="5 4" />
          <path d="M125 114 H175 M225 114 H275" />
        </g>
        <g className="fill-white stroke-indigo-600 dark:fill-slate-900 dark:stroke-indigo-400" strokeWidth="1.75">
          <rect x="80" y="90" width="46" height="48" rx="6" />
          <rect x="176" y="84" width="48" height="60" rx="6" />
          <rect x="274" y="90" width="46" height="48" rx="6" />
        </g>
        <text x="200" y="118" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono font-semibold">
          SLO
        </text>
      </svg>
    );
  }

  if (pattern === 'security') {
    return (
      <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${code}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${code})`} />
        <g className="stroke-blue-600/50 dark:stroke-blue-400/50" strokeWidth="1.5" fill="none">
          <circle cx="200" cy="112" r="72" strokeDasharray="6 4" />
          <circle cx="200" cy="112" r="46" />
        </g>
        <path
          d="M200 72 L232 86 V114 C232 135 218 150 200 158 C182 150 168 135 168 114 V86 L200 72 Z"
          className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-400"
          strokeWidth="2"
        />
        <text x="200" y="118" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-mono font-semibold">
          mTLS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`grid-${code}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="225" fill={`url(#grid-${code})`} />
      <g className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-400" strokeWidth="1.75">
        <rect x="78" y="64" width="104" height="96" rx="6" />
        <rect x="218" y="64" width="104" height="96" rx="6" />
      </g>
      <g className="stroke-slate-400/60 dark:stroke-slate-600" strokeWidth="1.5">
        <line x1="94" y1="92" x2="166" y2="92" />
        <line x1="94" y1="112" x2="152" y2="112" />
        <line x1="94" y1="132" x2="160" y2="132" />
        <line x1="234" y1="92" x2="306" y2="92" />
        <line x1="234" y1="112" x2="290" y2="112" />
        <line x1="182" y1="112" x2="218" y2="112" />
      </g>
    </svg>
  );
}

export function CourseVisual({ course, className }: CourseVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (course.coverImageUrl && !imgFailed) {
    return (
      <div
        className={cn(
          'relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800',
          className
        )}
      >
        <img
          src={course.coverImageUrl}
          alt={course.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300',
        className
      )}
    >
      <TechnicalBlueprintSvg pattern={course.visualPattern} code={course.code} />
      <div className="pointer-events-none absolute bottom-3 left-4 font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
        {course.code} · {course.categoryName}
      </div>
    </div>
  );
}
