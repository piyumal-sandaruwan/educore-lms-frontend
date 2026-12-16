import { ArrowUpRight, GraduationCap, Menu, Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "@/src/context/AuthContext";
import { useTheme } from "@/src/context/ThemeContext";
import { cn } from "@/src/lib/utils";

export function TopBar({
  onOpenMobileSidebar,
}: {
  onOpenMobileSidebar: () => void;
}) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const workspace = user ? `/${user.role}` : "/login";
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      isActive
        ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white",
    );
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-3 backdrop-blur-xl sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          aria-controls="mobile-navigation"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold sm:text-xl tracking-tight"
        >
          <span className="hidden h-9 w-9 items-center justify-center rounded-xl bg-blue-600 min-[360px]:flex text-white">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            EduCore<span className="text-blue-600">.</span>
          </span>
        </Link>
      </div>
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-1 xl:flex"
      >
        <NavLink to="/" end className={linkClass}>
          Overview
        </NavLink>
        <NavLink to="/courses" className={linkClass}>
          Courses
        </NavLink>
        <NavLink to="/tracks" className={linkClass}>
          Learning tracks
        </NavLink>
      </nav>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
        <Link
          to={workspace}
          className="hidden text-sm font-semibold text-slate-600 sm:block dark:text-slate-300"
        >
          {user ? "My workspace" : "Sign in"}
        </Link>
        <Link
          to={user ? "/courses" : "/register"}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 sm:px-4 sm:text-sm"
        >
          {user ? "Explore courses" : "Get started"}
          <ArrowUpRight
            className="hidden h-4 w-4 sm:block"
            aria-hidden="true"
          />
        </Link>
      </div>
    </header>
  );
}
