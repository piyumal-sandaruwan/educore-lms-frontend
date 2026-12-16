import {
  Award,
  BookOpen,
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
  lab: 'Hands-on Lab',
  reading: 'Reference PDF',
  quiz: 'Assessment',
};

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user, enrollInCourse, isEnrolledInCourse } = useAuth();

  const [course, setCourse] = useState<CourseDto | null>(null);
  const [instructor, setInstructor] = useState<InstructorDto | null>(null);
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

    courseService.getCourseByIdOrSlug(slug).then(async (found) => {
      if (!mounted) return;
      setCourse(found);
      if (found) {
        const inst = await courseService.getInstructorById(found.instructorId);
        if (mounted) setInstructor(inst);
      }
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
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
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Course not found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested course identifier does not match any active syllabus in our catalog.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Return to Course Catalog
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolledInCourse(course.id);

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await enrollInCourse(course.id);
      setEnrollMessage(
        user
          ? 'Enrollment saved to your learner profile.'
          : 'Signed in as Demo Student and saved enrollment to localStorage.'
      );
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="pb-16">
      {/* Course Header Band */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Link to="/courses" className="hover:text-blue-600 dark:hover:text-blue-400">
              Course Catalog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              to={`/courses?category=${course.categoryId}`}
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              {course.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono-tabular font-medium text-slate-800 dark:text-slate-200">
              {course.code}
            </span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Overview */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-mono-tabular text-blue-600 dark:text-blue-400">
                  {course.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{course.level}</span>
                <span aria-hidden="true">·</span>
                <span>Updated {course.lastUpdated}</span>
                <span aria-hidden="true">·</span>
                <span>{course.language}</span>
              </div>

              <h1
                className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {course.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {course.subtitle}
              </p>

              {/* Quantitative Metrics Line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700 tabular-nums dark:border-slate-800 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {course.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    ({formatNumber(course.reviewCount)} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>{formatNumber(course.enrolledCount)} enrolled</span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{formatDurationHours(course.durationHours)} total</span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>{course.labsCount} guided labs</span>
                </div>
              </div>

              {/* Skills Covered (clean unboxed typographic list) */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Core Skills Covered
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {course.skills.join(' · ')}
                </p>
              </div>
            </div>

            {/* Right Enrollment Action Card */}
            <div className="lg:col-span-4">
              <Card className="overflow-hidden">
                <CourseVisual course={course} className="border-b border-slate-200 dark:border-slate-800" />
                <CardContent className="p-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                      {course.priceUsd === 0 ? 'Free' : `$${course.priceUsd}`}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Self-paced access
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {enrolled ? (
                      <>
                        <div className="flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Enrolled in Course</span>
                        </div>
                        <Link
                          to="/student"
                          className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                        >
                          Open Student Portal
                        </Link>
                      </>
                    ) : (
                      <Button
                        onClick={handleEnroll}
                        disabled={enrolling}
                        size="lg"
                        className="w-full"
                      >
                        {enrolling ? 'Enrolling...' : 'Enroll in Course'}
                      </Button>
                    )}

                    {enrollMessage && (
                      <p className="text-xs leading-relaxed text-blue-600 dark:text-blue-400">
                        {enrollMessage}
                      </p>
                    )}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span className="tabular-nums">
                        {course.modules.length} modules · {course.lessonsCount} structured lessons
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FlaskConical className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span className="tabular-nums">
                        {course.labsCount} interactive lab configurations
                      </span>
                    </li>
                    {course.certificateIncluded && (
                      <li className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span>Verified completion certificate included</span>
                      </li>
                    )}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Description, Outcomes, Curriculum, Instructor, Reviews */}
      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Course Overview & Outcomes */}
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Course Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {course.description}
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  What You Will Master
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Curriculum Accordion */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Curriculum Syllabus
                </h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {course.modules.length} modules · {formatDurationHours(course.durationHours)}
                </span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                {course.modules.map((mod, idx) => {
                  const totalMins = mod.lessons.reduce(
                    (acc, les) => acc + les.durationMinutes,
                    0
                  );
                  return (
                    <AccordionItem
                      key={mod.id}
                      title={`${String(mod.order).padStart(2, '0')}. ${mod.title}`}
                      meta={`${mod.lessons.length} items · ${totalMins}m`}
                      description={mod.description}
                      defaultOpen={idx === 0}
                    >
                      <ul className="divide-y divide-slate-200/70 dark:divide-slate-800">
                        {mod.lessons.map((lesson) => {
                          const Icon = LESSON_ICON[lesson.type];
                          return (
                            <li
                              key={lesson.id}
                              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                            >
                              <div className="flex items-start gap-3">
                                <Icon
                                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                                  aria-hidden="true"
                                />
                                <div>
                                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                    {lesson.title}
                                  </p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {LESSON_LABEL[lesson.type]} · {lesson.summary}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 pl-7 sm:pl-0 shrink-0">
                                {lesson.isFreePreview && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewLesson(lesson)}
                                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
                                  >
                                    Preview Summary
                                  </button>
                                )}
                                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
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

              {/* Interactive Lesson Preview Panel when user clicks Preview Summary */}
              {previewLesson && (
                <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                        Free Lesson Preview · {previewLesson.durationMinutes} min
                      </p>
                      <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {previewLesson.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {previewLesson.summary} Full interactive playback and downloadable PDF lab guides unlock inside the Student Learning Workspace (Phase 2).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewLesson(null)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Prerequisites */}
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Prerequisites
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {course.prerequisites.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </section>

            {/* Student Reviews */}
            {course.reviews.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Learner Feedback
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {course.reviews.map((rev) => (
                    <Card key={rev.id}>
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                            {rev.rating}.0
                          </span>
                          <span>{rev.date}</span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          “{rev.comment}”
                        </p>
                        <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {rev.authorName} · {rev.authorRole}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Instructor Bio Card */}
          <aside className="lg:col-span-4">
            {instructor && (
              <Card>
                <CardContent className="p-6">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Lead Instructor
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    {instructor.avatarUrl ? (
                      <img
                        src={instructor.avatarUrl}
                        alt={instructor.fullName}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-100 font-display text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {instructor.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {instructor.fullName}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {instructor.title}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 font-mono-tabular text-xs font-medium text-blue-600 dark:text-blue-400">
                    {instructor.credentials}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {instructor.bio}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center tabular-nums dark:border-slate-800">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {instructor.rating.toFixed(1)}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Rating</p>
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {instructor.coursesCount}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Courses</p>
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {formatNumber(instructor.learnersCount)}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Learners</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
