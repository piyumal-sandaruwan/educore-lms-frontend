import { ArrowRight, CheckCircle2, Cpu, Globe, Lock, Server } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BlurText } from '@/src/components/animations/BlurText';
import { CountUp } from '@/src/components/animations/CountUp';
import { FadeContent } from '@/src/components/animations/FadeContent';
import { CourseCard } from '@/src/components/courses/CourseCard';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { courseService } from '@/src/services/courseService';
import type {
  CategoryDto,
  CourseDto,
  InstructorDto,
  TestimonialDto,
} from '@/src/types/lms';

const CATEGORY_ICON_MAP: Record<string, typeof Globe> = {
  networking: Globe,
  cloud: Server,
  cybersecurity: Lock,
  fullstack: Cpu,
};

export function HomePage() {
  const [featuredCourses, setFeaturedCourses] = useState<CourseDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialDto[]>([]);
  const [instructors, setInstructors] = useState<Record<string, InstructorDto>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      courseService.getCourses({ featuredOnly: true }),
      courseService.getCategories(),
      courseService.getTestimonials(),
      courseService.getInstructors(),
    ]).then(([courses, cats, tests, insts]) => {
      if (!mounted) return;
      const instMap: Record<string, InstructorDto> = {};
      insts.forEach((inst) => {
        instMap[inst.id] = inst;
      });
      setFeaturedCourses(courses);
      setCategories(cats);
      setTestimonials(tests);
      setInstructors(instMap);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800">
      {/* 1. Hero Section + Full-Width Proof Strip */}
      <section className="hero-panel bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-12">
            {/* Hero Left Copy */}
            <div className="flex flex-col justify-center xl:col-span-6">
              <p className="section-eyebrow">
                YOUR NEXT CHAPTER STARTS HERE
              </p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-slate-900 dark:text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.35rem)',
                  lineHeight: 1.12,
                  textWrap: 'balance',
                }}
              >
                <BlurText text="Build real skills. Shape what comes next." />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Turn curiosity into capability. Explore hands-on courses in networking, cloud, security, and software engineering — with a clear path from your first lesson to your next milestone.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/courses"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <span>Find your next course</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/tracks"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Explore learning tracks
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  Hands-on routing & cloud labs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  Verified completion certificates
                </span>
              </div>
            </div>

            {/* Hero Right Media (16:9 / full height balanced split) */}
            <div className="xl:col-span-6">
              <div className="relative aspect-[5/4] max-h-[460px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
                <img
                  src="/src/assets/images/hero_educore_campus_1797445267884.jpg"
                  alt="Engineers collaborating at the EduCore technical training studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-6 pt-20 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">Learn by doing</p>
                  <p className="mt-2 font-display text-xl font-semibold">Real projects. Practical confidence.</p>
                  <p className="mt-2 text-sm text-slate-200">Guided labs for the systems you’ll build tomorrow.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column proof strip directly below hero */}
          <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 md:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                <CountUp to={48200} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Enrolled Engineers Worldwide
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                <CountUp to={94.2} decimals={1} suffix="%" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                First-Attempt Certification Pass Rate
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                <CountUp to={34} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Interactive Lab Scenarios
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                <CountUp to={140} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Enterprise Training Partners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Section */}
      <section className="bg-slate-50 py-14 dark:bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Find your direction
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Structured specializations designed around production infrastructure responsibilities.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 whitespace-nowrap shrink-0 hover:text-blue-700 dark:text-blue-400"
            >
              <span>View all 8 courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => {
              const Icon = CATEGORY_ICON_MAP[cat.id] ?? Globe;
              return (
                <FadeContent key={cat.id} delay={idx * 40}>
                  <Link
                    to={`/courses?category=${cat.id}`}
                    className="course-surface group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-blue-600 transition-colors group-hover:bg-blue-50 dark:bg-slate-800 dark:text-blue-400 dark:group-hover:bg-blue-950/60">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono-tabular text-xs font-medium text-slate-400 dark:text-slate-500">
                          {cat.trackCode}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-base font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {cat.description}
                      </p>
                    </div>
                    <p className="mt-5 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                      {cat.courseCount} specialized courses
                    </p>
                  </Link>
                </FadeContent>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Courses Grid */}
      <section className="bg-white py-14 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                A great place to start
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Instructor-authored courses combining recorded technical briefings, packet labs, and graded checkpoints.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 whitespace-nowrap shrink-0 hover:text-blue-700 dark:text-blue-400"
            >
              <span>Browse full catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[0, 1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <Skeleton className="aspect-video w-full rounded-none" />
                  <div className="space-y-3 p-5">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredCourses.map((course, idx) => (
                <FadeContent key={course.id} delay={idx * 50}>
                  <CourseCard
                    course={course}
                    instructor={instructors[course.instructorId]}
                  />
                </FadeContent>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Attributable Testimonials */}
      <section className="bg-slate-50 py-14 dark:bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Built for your next breakthrough
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Measured operational improvements reported by cohort graduates across enterprise infrastructure teams.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {testimonials.map((item, idx) => (
              <FadeContent key={item.id} delay={idx * 50}>
                <Card className="flex h-full flex-col justify-between">
                  <CardContent className="flex-1 p-6">
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.outcomeMetric}
                    </p>
                    <blockquote className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      “{item.quote}”
                    </blockquote>
                  </CardContent>
                  <div className="flex items-center gap-3 border-t border-slate-100 px-6 py-4 dark:border-slate-800">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-display text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.fullName}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.role} · {item.organization}
                      </p>
                    </div>
                  </div>
                </Card>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Conversion Section */}
      <section className="bg-white py-14 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Ready to start a structured technical track?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Choose a subject, follow a learning track, and build your skills one lesson at a time. Create a free demo account to save the courses that interest you.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Create Learner Account
              </Link>
              <Link
                to="/courses"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Inspect Syllabi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
