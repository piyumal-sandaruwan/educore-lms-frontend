import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers3,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";
import { Card, CardContent } from "@/src/components/ui/Card";
import { PageHeading } from "@/src/components/ui/PageHeading";
import { useAuth } from "@/src/context/AuthContext";
import { courseService } from "@/src/services/courseService";
import type { CourseDto, UserRole } from "@/src/types/lms";

interface PortalPreviewPageProps {
  portalName: string;
  targetRole: Exclude<UserRole, "guest">;
  summary: string;
  plannedModules: string[];
}

export function PortalPreviewPage({
  portalName,
  targetRole,
  summary,
  plannedModules,
}: PortalPreviewPageProps) {
  const { user, activeRole, switchRole, enrollments, isAuthBusy } = useAuth();
  const [courses, setCourses] = useState<CourseDto[]>([]);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    let mounted = true;
    courseService
      .getCourses()
      .then((data) => {
        if (mounted) setCourses(data);
      })
      .catch(() => {
        if (mounted) setLoadError(true);
      });
    return () => {
      mounted = false;
    };
  }, []);
  const studentView = targetRole === "student" && activeRole === "student";
  const completed = enrollments.filter((e) => e.progressPercent >= 100).length;
  const stats = studentView
    ? [
        {
          label: "Enrolled courses",
          value: enrollments.length,
          icon: BookOpen,
        },
        { label: "Completed courses", value: completed, icon: CheckCircle2 },
        {
          label: "Courses in progress",
          value: enrollments.filter(
            (e) => e.progressPercent > 0 && e.progressPercent < 100,
          ).length,
          icon: GraduationCap,
        },
      ]
    : [
        {
          label: "Workspace",
          value: targetRole.charAt(0).toUpperCase() + targetRole.slice(1),
          icon: Compass,
        },
        {
          label: "Planned modules",
          value: plannedModules.length,
          icon: Layers3,
        },
        { label: "Availability", value: "Preview", icon: BookOpen },
      ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeading
        eyebrow={`${targetRole} workspace · preview`}
        title={
          user && activeRole === targetRole
            ? `Welcome back, ${user.fullName.split(" ")[0]}.`
            : portalName
        }
      >
        {summary}
      </PageHeading>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <p className="mt-1 font-display text-2xl font-bold">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {studentView && (
        <section aria-labelledby="saved-courses-title">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="saved-courses-title"
              className="font-display text-xl font-bold"
            >
              Your course collection
            </h2>
            <Link
              to="/courses"
              className="text-sm font-semibold text-blue-600 dark:text-blue-400"
            >
              Explore courses →
            </Link>
          </div>
          {enrollments.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center px-6 py-10 text-center">
                <BookOpen
                  className="h-8 w-8 text-blue-500"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold">
                  A fresh start, full of possibilities.
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Find a course that sparks your curiosity. Your enrolled
                  courses will appear here.
                </p>
                <Link
                  to="/courses"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  Find a course <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {enrollments.map((enrollment) => {
                const course = courses.find(
                  (c) => c.id === enrollment.courseId,
                );
                return (
                  <Card key={enrollment.id}>
                    <CardContent className="p-6">
                      <p className="section-eyebrow">
                        {course?.categoryName ?? "Your enrollment"}
                      </p>
                      <h3 className="mt-3 font-display text-lg font-semibold">
                        {course?.title ??
                          (loadError
                            ? "Course details unavailable"
                            : "Loading course details…")}
                      </h3>
                      <div className="mt-5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>Course progress</span>
                        <span>{enrollment.progressPercent}%</span>
                      </div>
                      <progress
                        aria-label={`${course?.title ?? "Course"} progress`}
                        max={100}
                        value={enrollment.progressPercent}
                        className="mt-2 h-2 w-full overflow-hidden rounded-full accent-blue-600"
                      />
                      {course && (
                        <Link
                          to={`/courses/${course.slug}`}
                          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"
                        >
                          View syllabus <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="planned-modules-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="planned-modules-title"
            className="font-display text-xl font-bold"
          >
            Inside your workspace
          </h2>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            Coming in phase 2
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {plannedModules.map((module, index) => (
            <Card key={module}>
              <CardContent className="flex items-start gap-4 p-6">
                <span className="font-mono-tabular text-sm font-semibold text-blue-500">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{module}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Planned feature · preview only
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      {activeRole !== targetRole && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/30">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Explore this workspace with the {targetRole} demo profile.
          </p>
          <Button disabled={isAuthBusy} onClick={() => switchRole(targetRole)}>
            {isAuthBusy ? "Switching…" : `Try ${targetRole} demo`}
          </Button>
        </div>
      )}
    </div>
  );
}
