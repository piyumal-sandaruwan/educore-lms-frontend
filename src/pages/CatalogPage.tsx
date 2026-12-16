import { AlertCircle, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CourseCard } from '@/src/components/courses/CourseCard';
import { Button } from '@/src/components/ui/Button';
import { Input, Select } from '@/src/components/ui/Input';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { cn } from '@/src/lib/utils';
import { courseService } from '@/src/services/courseService';
import type {
  CategoryDto,
  CourseDto,
  CourseLevel,
  CourseSortOption,
  InstructorDto,
} from '@/src/types/lms';

const LEVELS: (CourseLevel | 'all')[] = ['all', 'Beginner', 'Intermediate', 'Advanced'];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('q') || '';
  const initialLevel = (searchParams.get('level') as CourseLevel | 'all') || 'all';
  const initialSort = (searchParams.get('sort') as CourseSortOption) || 'popular';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | 'all'>(initialLevel);
  const [sortBy, setSortBy] = useState<CourseSortOption>(initialSort);

  const [courses, setCourses] = useState<CourseDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [instructors, setInstructors] = useState<Record<string, InstructorDto>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sync URL query params when category param changes externally (e.g., from Footer or Home links)
  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    if (paramCat !== selectedCategory) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    Promise.all([courseService.getCategories(), courseService.getInstructors()]).then(
      ([cats, insts]) => {
        setCategories(cats);
        const map: Record<string, InstructorDto> = {};
        insts.forEach((inst) => {
          map[inst.id] = inst;
        });
        setInstructors(map);
      }
    );
  }, []);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await courseService.getCourses({
        search: searchQuery,
        categoryId: selectedCategory,
        level: selectedLevel,
        sortBy,
      });
      setCourses(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load courses.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory, selectedLevel, sortBy]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCourses();
    }, 90);
    return () => clearTimeout(timer);
  }, [fetchCourses]);

  const updateFilters = (updates: {
    q?: string;
    category?: string;
    level?: CourseLevel | 'all';
    sort?: CourseSortOption;
  }) => {
    const nextQ = updates.q !== undefined ? updates.q : searchQuery;
    const nextCat = updates.category !== undefined ? updates.category : selectedCategory;
    const nextLevel = updates.level !== undefined ? updates.level : selectedLevel;
    const nextSort = updates.sort !== undefined ? updates.sort : sortBy;

    setSearchQuery(nextQ);
    setSelectedCategory(nextCat);
    setSelectedLevel(nextLevel);
    setSortBy(nextSort);

    const nextParams = new URLSearchParams();
    if (nextQ.trim()) nextParams.set('q', nextQ.trim());
    if (nextCat !== 'all') nextParams.set('category', nextCat);
    if (nextLevel !== 'all') nextParams.set('level', nextLevel);
    if (nextSort !== 'popular') nextParams.set('sort', nextSort);
    setSearchParams(nextParams, { replace: true });
  };

  const resetFilters = () => {
    updateFilters({ q: '', category: 'all', level: 'all', sort: 'popular' });
  };

  const hasActiveFilters = useMemo(
    () =>
      searchQuery.trim().length > 0 ||
      selectedCategory !== 'all' ||
      selectedLevel !== 'all' ||
      sortBy !== 'popular',
    [searchQuery, selectedCategory, selectedLevel, sortBy]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Course Catalog
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Search accredited technical courses by discipline, skill topic, or complexity level. Every course includes structured modules and lab verification.
        </p>

        {/* Search & Filter Controls */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => updateFilters({ q: e.target.value })}
              placeholder="Search by title, code (NET-201), or skill (OSPF, Kubernetes)..."
              aria-label="Search courses"
              className="pl-10 pr-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => updateFilters({ q: '' })}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <Select
              aria-label="Filter by difficulty level"
              value={selectedLevel}
              onChange={(e) => updateFilters({ level: e.target.value as CourseLevel | 'all' })}
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'all' ? 'All Difficulty Levels' : lvl}
                </option>
              ))}
            </Select>
          </div>

          <div className="md:col-span-3">
            <Select
              aria-label="Sort courses"
              value={sortBy}
              onChange={(e) => updateFilters({ sort: e.target.value as CourseSortOption })}
            >
              <option value="popular">Sort: Most Enrolled</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="duration-asc">Sort: Shortest Duration</option>
              <option value="newest">Sort: Course Code</option>
            </Select>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Course categories"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => updateFilters({ category: 'all' })}
              className={cn(
                'rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                selectedCategory === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              )}
            >
              All Disciplines
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => updateFilters({ category: cat.id })}
                className={cn(
                  'rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  selectedCategory === cat.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            <span>
              {loading ? 'Loading courses...' : `${courses.length} ${courses.length === 1 ? 'course' : 'courses'} shown`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Area: Loading / Error / Empty / Grid */}
      <div className="mt-8">
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50/60 px-6 py-14 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
              Could not load course catalog
            </h2>
            <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-300">
              {error}
            </p>
            <Button onClick={fetchCourses} variant="outline" className="mt-5">
              Retry Request
            </Button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <Skeleton className="aspect-video w-full rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-3.5 w-36" />
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
            <SlidersHorizontal className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              No matching courses found
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
              No courses matched your current search term or filter combination. Try broadening your discipline or clearing active filters.
            </p>
            <Button onClick={resetFilters} className="mt-6">
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                instructor={instructors[course.instructorId]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
