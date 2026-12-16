import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '@/src/context/AuthContext';
import { cn } from '@/src/lib/utils';

interface TopBarProps {
  onOpenMobileSidebar: () => void;
}

export function TopBar({ onOpenMobileSidebar }: TopBarProps) {
  const { user } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:text-slate-900 dark:hover:text-white',
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-600 dark:text-slate-300'
    );

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-8 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950/95">
      {/* Zone 1: Brand wordmark + mobile sidebar drawer trigger */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white"
        >
          EduCore
        </Link>
      </div>

      {/* Zone 2: 4 concise single-line text navigation links */}
      <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
        <NavLink to="/" end className={linkClass}>
          Overview
        </NavLink>
        <NavLink to="/courses" className={linkClass}>
          Course Catalog
        </NavLink>
        <NavLink to="/tracks" className={linkClass}>
          Learning Tracks
        </NavLink>
        <NavLink to={user ? '/student' : '/login'} className={linkClass}>
          {user ? `${user.fullName.split(' ')[0]} (${user.role})` : 'Sign In'}
        </NavLink>
      </nav>

      {/* Zone 3: 1 primary CTA button */}
      <div className="flex items-center shrink-0">
        <Link
          to={user ? '/courses' : '/register'}
          className="inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          {user ? 'Explore Courses' : 'Get Started'}
        </Link>
      </div>
    </header>
  );
}
