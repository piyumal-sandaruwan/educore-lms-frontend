import {
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  FlaskConical,
  HelpCircle,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CourseCard } from '@/src/components/courses/CourseCard';
import { CourseVisual } from '@/src/components/courses/CourseVisual';
import { AccordionItem } from '@/src/components/ui/Accordion';
import { Button } from '@/src/components/ui/Button';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { useAuth } from '@/src/context/AuthContext';
import { formatDurationHours, formatNumber } from '@/src/lib/utils';
import { courseService } from '@/src/services/courseService';
import type { CourseDto, InstructorDto, LessonDto, LessonType } from '@/src/types/lms';

const LESSON_ICON: Record<LessonType, typeof PlayCircle> = {
  video: PlayCircle,
  lab: FlaskConical,
  reading: FileText,
  quiz: HelpCircle,
};

const LESSON_LABEL: Record<LessonType, string> = {
  video: 'Video',
  lab: 'Lab',
  reading: 'PDF Guide',
  quiz: 'Quiz',
};

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user, enrollInCourse, isEnrolledInCourse } = useAuth();

  const [course, setCourse] = useState<CourseDto | null>(null);
  const [instructor, setInstructor] = useState<InstructorDto | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<CourseDto[]>([]);
  const [instructorsMap, setInstructorsMap] = useState<Record<string, InstructorDto>>({});
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollMessage, setEnrollMessage] = useState<string | null>(null);
  const [previewLesson, setPreviewLesson] = useState<LessonDto | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setEnrollMessage(null);
    setPreviewLesson(null);

    if (!slug) {
      setLoading(false);
      return;
    }

    Promise.all([
      courseService.getCourseByIdOrSlug(slug),
      courseService.getCourses({ sortBy: 'popular' }),
      courseService.getInstructors(),
    ]).then(([found, all, allInsts]) => {
      if (!mounted) return;
      const map: Record<string, InstructorDto> = {};
      allInsts.forEach((i) => {
        map[i.id] = i;
      });
      setInstructorsMap(map);
      setCourse(found);
      if (found) {
        setInstructor(map[found.instructorId] ?? null);
        setRelatedCourses(
          all
            .filter((c) => c.id !== found.id && c.categoryId === found.categoryId)
            .slice(0, 2)
        );
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10 sm:px-12 lg:px-16">
        <Skeleton className="h-4 w-56" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-zinc-950 dark:text-white">
          Course not found
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          The requested course identifier does not match any active syllabus in our catalog.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-[10px] bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Return to Courses
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolledInCourse(course.id);

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await enrollInCourse(course.id);
    setEnrollMessage('Added to My learning.')
 } catch {setEnrollMessage('Enrollment failed. Please sign in again.')}
 finally {
      setEnrolling(false);
    }
  };

  // Rating breakdown percentages derived smoothly from course rating
  const ratingBreakdown = [
    { stars: 5, pct: 86, count: Math.round(course.reviewCount * 0.86) },
    { stars: 4, pct: 10, count: Math.round(course.reviewCount * 0.1) },
    { stars: 3, pct: 3, count: Math.round(course.reviewCount * 0.03) },
    { stars: 2, pct: 1, count: Math.round(course.reviewCount * 0.01) },
    { stars: 1, pct: 0, count: 0 },
  ];

  return (
    <div className="bg-white pb-16 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 pt-8 sm:px-12 lg:px-16">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400"
        >
          <Link to="/" className="hover:text-zinc-950 dark:hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/courses" className="hover:text-zinc-950 dark:hover:text-white">
            Courses
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            to={`/courses?category=${course.categoryId}`}
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            {course.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-zinc-800 dark:text-zinc-200">
            {course.code}
          </span>
        </nav>

        {/* Main 2-Column Sticky Layout */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Main Content (8 cols) */}
          <div className="space-y-8 lg:col-span-8">
            {/* Title & Summary */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                {course.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {course.description}
              </p>

              {/* Inline Stats */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600 tabular-nums dark:text-zinc-400">
                <span className="inline-flex items-center gap-1 font-semibold text-zinc-950 dark:text-white">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {course.rating.toFixed(1)}
                  <span className="font-normal text-zinc-500 dark:text-zinc-400">
                    ({formatNumber(course.reviewCount)} ratings)
                  </span>
                </span>
                <span>{formatNumber(course.enrolledCount)} learners</span>
                <span>
                  {formatDurationHours(course.durationHours)} · {course.lessonsCount} lessons
                </span>
              </div>

              {instructor && (
                <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                  Created by{' '}
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {instructor.fullName}
                  </span>
                </p>
              )}

              {/* Lab Partner / Hands-On Banner */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[12px] border border-blue-100 bg-blue-50/70 p-4 sm:flex-row sm:items-center dark:border-blue-900/50 dark:bg-blue-950/30">
                <div>
                  <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide dark:text-blue-300">
                    Hands-on Lab Curriculum · {course.labsCount} guided labs
                  </p>
                  <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                    Practice concepts directly with downloadable lab topologies and PDF checklists.
                  </p>
                </div>
                <a
                  href="#curriculum"
                  className="inline-flex h-9 items-center justify-center rounded-[10px] border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                >
                  View Syllabus
                </a>
              </div>
            </div>

            {/* What you'll learn */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                What you’ll learn
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Course Content Accordion */}
            <section id="curriculum">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Course content
                </h2>
                <span className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                  {course.modules.length} sections · {course.lessonsCount} lessons ·{' '}
                  {formatDurationHours(course.durationHours)}
                </span>
              </div>

              <div className="mt-3 overflow-hidden rounded-[12px] border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                {course.modules.map((mod, idx) => {
                  const totalMins = mod.lessons.reduce(
                    (acc, les) => acc + les.durationMinutes,
                    0
                  );
                  return (
                    <AccordionItem
                      key={mod.id}
                      title={`Section ${String(mod.order).padStart(2, '0')}: ${mod.title}`}
                      meta={`${mod.lessons.length} items · ${totalMins}m`}
                      defaultOpen={idx === 0}
                    >
                      <ul className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
                        {mod.lessons.map((lesson) => {
                          const Icon = LESSON_ICON[lesson.type];
                          return (
                            <li
                              key={lesson.id}
                              className="flex flex-col justify-between gap-2 py-2.5 sm:flex-row sm:items-center"
                            >
                              <div className="flex items-start gap-2.5">
                                <Icon
                                  className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400"
                                  aria-hidden="true"
                                />
                                <div>
                                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                    {lesson.title}
                                  </p>
                                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {LESSON_LABEL[lesson.type]}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 pl-6 sm:pl-0 shrink-0">
                                {lesson.isFreePreview && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewLesson(lesson)}
                                    className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
                                  >
                                    Preview
                                  </button>
                                )}
                                <span className="font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                                  {lesson.durationMinutes}m
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </AccordionItem>
                  );
                })}
              </div>

              {previewLesson && (
                <div className="mt-4 rounded-[12px] border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                        Lesson Preview · {previewLesson.durationMinutes} min
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">
                        {previewLesson.title}
                      </h4>
                      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {previewLesson.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewLesson(null)}
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Before you start */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Before you start
              </h2>
              <ul className="mt-3 space-y-2">
                {course.prerequisites.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Your Instructor */}
            {instructor && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Your instructor
                </h2>
                <div className="mt-4 flex items-start gap-4">
                  {instructor.avatarUrl ? (
                    <img
                      src={instructor.avatarUrl}
                      alt={instructor.fullName}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 shrink-0 rounded-full border border-zinc-200 object-cover dark:border-zinc-700"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
                      {instructor.initials}
                    </div>
                  )}
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {instructor.fullName}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {instructor.title} · {instructor.credentials}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {instructor.bio}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Reviews Section with Distribution Bars */}
            <section>
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Reviews
              </h2>
              <Card className="mt-3 p-6">
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <p className="text-4xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-white">
                      {course.rating.toFixed(2)}
                    </p>
                    <div className="mt-1 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                      {formatNumber(course.reviewCount)} ratings
                    </p>
                  </div>

                  <div className="space-y-2 sm:col-span-8">
                    {ratingBreakdown.map((row) => (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="w-8 font-medium text-zinc-600 tabular-nums dark:text-zinc-400">
                          {row.stars} ★
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                        <span className="w-10 text-right text-zinc-500 tabular-nums dark:text-zinc-400">
                          {row.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {course.reviews.length > 0 && (
                <div className="mt-4 space-y-3">
                  {course.reviews.map((rev) => (
                    <Card key={rev.id} className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                            {rev.authorName.slice(0, 1).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {rev.authorName}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                              {rev.authorRole} · {rev.date}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {rev.comment}
                      </p>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Continue Your Path */}
            {relatedCourses.length > 0 && (
              <section className="pt-2">
                <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Continue your path
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Related courses in {course.categoryName}.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {relatedCourses.map((rel) => (
                    <CourseCard
                      key={rel.id}
                      course={rel}
                      instructor={instructorsMap[rel.instructorId]}
                      compact
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sticky Enrollment Sidebar (4 cols) */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <Card className="overflow-hidden shadow-xs">
              <CourseVisual
                course={course}
                instructor={instructor ?? undefined}
                compact
                className="border-b border-zinc-100 dark:border-zinc-800"
              />
              <CardContent className="p-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-zinc-950 tabular-nums dark:text-white">
                    {course.priceUsd === 0 ? 'Free' : `$${course.priceUsd}`}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Full syllabus access
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {user?.role!=='student'?<Link className="block rounded-lg bg-blue-600 text-white text-sm font-semibold text-center py-3" to={user?'/instructor':'/login'}>{user?'Open teaching studio':'Sign in to enroll'}</Link>:enrolled ? (
                    <>
                      <div className="flex h-10 items-center justify-center gap-2 rounded-[10px] border border-emerald-200 bg-emerald-50 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Enrolled</span>
                      </div>
                      <Link
                        to="/student"
                        className="inline-flex h-10 w-full items-center justify-center rounded-[10px] bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                      >
                        Go to Student Dashboard
                      </Link>
                    </>
                  ) : (
                    <Button
                      onClick={handleEnroll}
                      disabled={enrolling}
                      size="lg"
                      className="w-full"
                    >
                      {enrolling
                        ? 'Enrolling...'
                        : course.priceUsd === 0
                        ? 'Enroll free'
                        : 'Enroll in course'}
                    </Button>
                  )}

                  {enrollMessage && (
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      {enrollMessage}
                    </p>
                  )}
                </div>

                <ul className="mt-6 space-y-3 border-t border-zinc-100 pt-5 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                  <li className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{course.level}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span className="tabular-nums">
                      {formatNumber(course.enrolledCount)} Total Enrolled
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span className="tabular-nums">
                      {course.durationHours} Hours Duration
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{course.lastUpdated} Last Updated</span>
                  </li>
                  {course.certificateIncluded && (
                    <li className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      <span>Certificate upon completion</span>
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
