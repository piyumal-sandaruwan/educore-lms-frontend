import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { courseService } from '@/src/services/courseService';
import type { CategoryDto, CourseDto } from '@/src/types/lms';

export function TracksPage() {
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [courses, setCourses] = useState<CourseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([courseService.getCategories(), courseService.getCourses()]).then(
      ([cats, allCourses]) => {
        setCategories(cats);
        setCourses(allCourses);
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Structured Learning Tracks
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Follow curated multi-course sequences from foundational protocols to advanced production architecture.
        </p>
      </div>

      {loading ? (
        <div className="mt-8 space-y-6">
          {[0, 1].map((n) => (
            <Skeleton key={n} className="h-44 w-full" />
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {categories.map((cat) => {
            const trackCourses = courses.filter((c) => c.categoryId === cat.id);
            const totalHours = trackCourses.reduce((sum, c) => sum + c.durationHours, 0);
            return (
              <Card key={cat.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
                    <div>
                      <p className="font-mono-tabular text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {cat.trackCode} · {trackCourses.length} courses · {totalHours}h total
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {cat.name}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {cat.description}
                      </p>
                    </div>
                    <Link
                      to={`/courses?category=${cat.id}`}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <span>Filter Track</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {trackCourses.map((c, idx) => (
                      <Link
                        key={c.id}
                        to={`/courses/${c.slug}`}
                        className="group flex items-start justify-between gap-4 rounded-lg border border-slate-200 p-4 transition-colors hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-700"
                      >
                        <div>
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            Course {String(idx + 1).padStart(2, '0')} · {c.code} · {c.level}
                          </p>
                          <p className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                            {c.title}
                          </p>
                        </div>
                        <span className="font-mono-tabular text-xs text-slate-500 shrink-0 dark:text-slate-400">
                          {c.durationHours}h
                        </span>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
