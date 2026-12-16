import {
  BookOpen,
  Compass,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sun,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/src/context/AuthContext";
import { useTheme } from "@/src/context/ThemeContext";
import { cn } from "@/src/lib/utils";
import type { UserRole } from "@/src/types/lms";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "guest", label: "Public Guest" },
  { value: "student", label: "Student Demo" },
  { value: "instructor", label: "Instructor Demo" },
  { value: "admin", label: "Admin Demo" },
];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, activeRole, switchRole, logout } = useAuth();
  const navigate = useNavigate();
  const drawerRef = useRef<HTMLDivElement>(null);
  const compact = collapsed && !mobileOpen;

  useEffect(() => {
    if (!mobileOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), select",
        ) ?? [],
      ).filter((el) => el.getClientRects().length > 0);
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseMobile();
      if (event.key !== "Tab") return;
      const elements = focusable();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [mobileOpen, onCloseMobile]);

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
      compact && "justify-center px-2",
      isActive
        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20 dark:bg-blue-600 dark:text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white",
    );

  const handleRoleChange = async (role: UserRole) => {
    await switchRole(role);
    onCloseMobile();
  };

  const handleLogout = async () => {
    await logout();
    onCloseMobile();
    navigate("/");
  };

  const sidebarBody = (mobile = false) => (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-slate-900">
      <div>
        {/* Sidebar Header & Collapse Control */}
        <div
          className={cn(
            "flex h-[76px] items-center border-b border-slate-200 px-4 dark:border-slate-800",
            compact ? "justify-center" : "justify-between",
          )}
        >
          {!compact && (
            <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
              LEARNING WORKSPACE
            </span>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="space-y-6 px-4 py-6">
          <div className="space-y-1">
            {!compact && (
              <p className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                Explore
              </p>
            )}
            <NavLink
              to="/"
              end
              onClick={onCloseMobile}
              className={navItemClass}
              title="Home"
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!compact && <span className="truncate">Home</span>}
            </NavLink>
            <NavLink
              to="/courses"
              onClick={onCloseMobile}
              className={navItemClass}
              title="Course Catalog"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!compact && <span className="truncate">Course Catalog</span>}
            </NavLink>
            <NavLink
              to="/tracks"
              onClick={onCloseMobile}
              className={navItemClass}
              title="Learning Tracks"
            >
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!compact && <span className="truncate">Learning Tracks</span>}
            </NavLink>
          </div>

          <div className="space-y-1 border-t border-slate-100 pt-4 dark:border-slate-800">
            {!compact && (
              <p className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                Role Portals
              </p>
            )}
            <NavLink
              to="/student"
              onClick={onCloseMobile}
              className={navItemClass}
              title="Student Portal"
            >
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!compact && <span className="truncate">Student Portal</span>}
            </NavLink>
            <NavLink
              to="/instructor"
              onClick={onCloseMobile}
              className={navItemClass}
              title="Instructor Studio"
            >
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!compact && <span className="truncate">Instructor Studio</span>}
            </NavLink>
            <NavLink
              to="/admin"
              onClick={onCloseMobile}
              className={navItemClass}
              title="Admin Console"
            >
              <LayoutDashboard
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              {!compact && <span className="truncate">Admin Console</span>}
            </NavLink>
          </div>

          <div className="space-y-1 border-t border-slate-100 pt-4 dark:border-slate-800">
            {!compact && (
              <p className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                Account
              </p>
            )}
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  onClick={onCloseMobile}
                  className={navItemClass}
                  title="Sign In"
                >
                  <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!compact && <span className="truncate">Sign In</span>}
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={onCloseMobile}
                  className={navItemClass}
                  title="Create Account"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!compact && <span className="truncate">Register</span>}
                </NavLink>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer",
                  compact && "justify-center px-2",
                )}
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!compact && <span className="truncate">Sign Out</span>}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Controls: Role Switcher & Theme Mode */}
      <div className="space-y-3 border-t border-slate-200 p-3 dark:border-slate-800">
        {!compact ? (
          <div className="space-y-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-950/70">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                Demo Role Switcher
              </span>
              <ShieldCheck
                className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
            </div>
            <label
              htmlFor={mobile ? "mobile-role-select" : "sidebar-role-select"}
              className="sr-only"
            >
              Active demo role
            </label>
            <select
              id={mobile ? "mobile-role-select" : "sidebar-role-select"}
              value={activeRole}
              onChange={(e) => handleRoleChange(e.target.value as UserRole)}
              className="h-9 w-full rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {user && (
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                Signed in as {user.fullName}
              </p>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={`Active role: ${activeRole}. Expand to switch`}
            className="flex h-10 w-full items-center justify-center rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ShieldCheck
              className="h-4 w-4 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
          </button>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className={cn(
            "flex h-10 w-full items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer",
            compact && "justify-center px-0",
          )}
        >
          {theme === "dark" ? (
            <Sun
              className="h-4 w-4 shrink-0 text-amber-400"
              aria-hidden="true"
            />
          ) : (
            <Moon
              className="h-4 w-4 shrink-0 text-indigo-600"
              aria-hidden="true"
            />
          )}
          {!compact && (
            <span className="whitespace-nowrap">
              {theme === "dark" ? "Light Appearance" : "Dark Appearance"}
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent collapsible sidebar */}
      <aside
        inert={mobileOpen}
        aria-label="Workspace sidebar"
        className={cn(
          "hidden lg:block shrink-0 border-r border-slate-200 transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-slate-800",
          collapsed ? "w-[72px]" : "w-[240px]",
        )}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarBody()}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation"
            className="relative z-10 h-full w-[min(300px,calc(100vw-32px))] overflow-y-auto border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
