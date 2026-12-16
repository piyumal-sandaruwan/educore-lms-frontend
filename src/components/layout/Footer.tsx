import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-2">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
            >
              EduCore
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Structured technical curricula, interactive network and cloud labs, and verified engineering certifications for modern infrastructure teams.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 text-sm">
            <div className="space-y-2.5">
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Curriculum
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/courses?category=networking" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Networking & Routing
                  </Link>
                </li>
                <li>
                  <Link to="/courses?category=cloud" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Cloud Architecture
                  </Link>
                </li>
                <li>
                  <Link to="/courses?category=cybersecurity" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Cybersecurity Ops
                  </Link>
                </li>
                <li>
                  <Link to="/courses?category=fullstack" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Software Engineering
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Platform
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/courses" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Course Catalog
                  </Link>
                </li>
                <li>
                  <Link to="/tracks" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Learning Tracks
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Learner Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Portals
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/student" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Student Workspace
                  </Link>
                </li>
                <li>
                  <Link to="/instructor" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Instructor Studio
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Admin Console
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>© 2026 EduCore Technical Learning Systems. All rights reserved.</p>
          <p>Academic Standards & Verified Lab Curriculum</p>
        </div>
      </div>
    </footer>
  );
}
