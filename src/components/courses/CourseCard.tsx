import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/src/components/animations/SpotlightCard';
import { CourseVisual } from '@/src/components/courses/CourseVisual';
import { useAuth } from '@/src/context/AuthContext';
import { formatDurationHours } from '@/src/lib/utils';
import type { CourseDto, InstructorDto } from '@/src/types/lms';

interface CourseCardProps {
  course: CourseDto;
  instructor?: InstructorDto;
  compact?: boolean;
}

export function CourseCard({ course, instructor, compact = false }: CourseCardProps) {
  const { isEnrolledInCourse } = useAuth();
  const enrolled = isEnrolledInCourse(course.id);

  return (
    <SpotlightCard className="group flex h-full flex-col transition-colors hover:border-blue-300 dark:hover:border-slate-700">
      <Link to={`/courses/${course.slug}`} aria-label={`View ${course.title}`} className="block rounded-t-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600">
        <CourseVisual course={course} instructor={instructor} size={compact ? 'sm' : 'md'} className="border-b border-slate-100 dark:border-slate-800" />
      </Link>

      <div className={compact ? 'flex flex-1 flex-col justify-between p-4' : 'flex flex-1 flex-col justify-between p-5'}>
        <div>
          {/* Unboxed clean metadata line (zero pill capsules) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono-tabular text-blue-600 dark:text-blue-400">
              {course.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{course.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{course.level}</span>
          </div>

          <Link
            to={`/courses/${course.slug}`}
            className="mt-2 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
              {course.title}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {course.subtitle}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {/* Instructor & Key Stats */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="truncate font-medium text-slate-700 dark:text-slate-300">
              {instructor?.fullName ?? 'EduCore Faculty'}
            </span>
            <div className="flex items-center gap-2 tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-slate-200">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {course.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatDurationHours(course.durationHours)}</span>
              <span aria-hidden="true">·</span>
              <span>{course.labsCount} labs</span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {course.priceUsd === 0 ? 'Free Track' : `$${course.priceUsd}`}
            </span>

            <Link
              to={`/courses/${course.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>{enrolled ? 'Enrolled · Syllabus' : 'View Course'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
