import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-950 dark:text-white"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white"
              >
                E
              </span>
              <span>EduCore</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Courses for real-world infrastructure, cloud architecture, and software engineering — built by practicing engineers.
            </p>
          </div>

          {/* 3 Structured Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 text-sm">
            <div className="space-y-3">
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Learn
              </p>
              <ul className="space-y-2.5 text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link to="/courses" className="hover:text-zinc-950 dark:hover:text-white">
                    All courses
                  </Link>
                </li>
                <li>
                  <Link to="/courses?price=free" className="hover:text-zinc-950 dark:hover:text-white">
                    Free courses
                  </Link>
                </li>
                <li>
                  <Link to="/tracks" className="hover:text-zinc-950 dark:hover:text-white">
                    Roles & learning paths
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Workspaces
              </p>
              <ul className="space-y-2.5 text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link to="/student" className="hover:text-zinc-950 dark:hover:text-white">
                    Student dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/instructor" className="hover:text-zinc-950 dark:hover:text-white">
                    Instructor studio
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-zinc-950 dark:hover:text-white">
                    Admin console
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Account
              </p>
              <ul className="space-y-2.5 text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link to="/login" className="hover:text-zinc-950 dark:hover:text-white">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-zinc-950 dark:hover:text-white">
                    Start free
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-100 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-900 dark:text-zinc-400">
          <p>© 2026 EduCore LMS. All rights reserved.</p>
          <p>Structured technical education platform</p>
        </div>
      </div>
    </footer>
  );
}
