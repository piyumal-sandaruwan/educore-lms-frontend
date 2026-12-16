import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Card, CardContent } from '@/src/components/ui/Card';
import { useAuth } from '@/src/context/AuthContext';
import type { UserRole } from '@/src/types/lms';

interface PortalPreviewPageProps {
  portalName: string;
  targetRole: Exclude<UserRole, 'guest'>;
  summary: string;
  plannedModules: string[];
}

export function PortalPreviewPage({
  portalName,
  targetRole,
  summary,
  plannedModules,
}: PortalPreviewPageProps) {
  const { user, activeRole, switchRole, enrollments } = useAuth();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Card>
        <CardContent className="p-8">
          <p className="font-mono-tabular text-xs font-semibold text-blue-600 dark:text-blue-400">
            Phase 1 Route Preview · Active Role: {activeRole}
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            {portalName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {summary}
          </p>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Scheduled Modules for Phase 2
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-300">
              {plannedModules.map((mod) => (
                <li key={mod} className="flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>

          {targetRole === 'student' && enrollments.length > 0 && (
            <p className="mt-5 text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              Current persisted enrollments for {user?.fullName ?? 'Demo Student'}: {enrollments.length}{' '}
              {enrollments.length === 1 ? 'course' : 'courses'} saved in localStorage.
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {activeRole !== targetRole && (
              <Button onClick={() => switchRole(targetRole)}>
                Switch Active Role to {targetRole.charAt(0).toUpperCase() + targetRole.slice(1)}
              </Button>
            )}
            <Link
              to="/courses"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Browse Course Catalog</span>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
