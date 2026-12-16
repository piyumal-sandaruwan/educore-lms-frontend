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
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Sheet } from '@/src/components/ui/Sheet';
import {
  SidebarContent,
  SidebarFooter,
  SidebarFrame,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  sidebarMenuButtonClasses,
  SidebarSeparator,
} from '@/src/components/ui/sidebar';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { cn } from '@/src/lib/utils';
import type { UserRole } from '@/src/types/lms';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'guest', label: 'Public Guest' },
  { value: 'student', label: 'Student Demo' },
  { value: 'instructor', label: 'Instructor Demo' },
  { value: 'admin', label: 'Admin Demo' },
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
  const compact = collapsed && !mobileOpen;

  const handleRoleChange = async (role: UserRole) => {
    await switchRole(role);
    onCloseMobile();
  };

  const handleLogout = async () => {
    await logout();
    onCloseMobile();
    navigate('/');
  };

  const renderBody = (isMobile = false) => {
    const isCollapsed = !isMobile && compact;

    return (
      <div className="flex h-full flex-col bg-[var(--sidebar)]">
        <SidebarHeader className={isCollapsed ? 'justify-center px-0' : 'justify-between'}>
          {!isCollapsed && (
            <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
              EduCore Workspace
            </span>
          )}

          {!isMobile ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            {!isCollapsed && <SidebarGroupLabel>Explore</SidebarGroupLabel>}
            <SidebarMenu>
              <SidebarMenuItem>
                <NavLink
                  to="/"
                  end
                  onClick={onCloseMobile}
                  title="Home"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Home</span>}
                </NavLink>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <NavLink
                  to="/courses"
                  onClick={onCloseMobile}
                  title="Course Catalog"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Course Catalog</span>}
                </NavLink>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <NavLink
                  to="/tracks"
                  onClick={onCloseMobile}
                  title="Learning Tracks"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Learning Tracks</span>}
                </NavLink>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          <SidebarSeparator />

          <SidebarGroup>
            {!isCollapsed && <SidebarGroupLabel>Role Portals</SidebarGroupLabel>}
            <SidebarMenu>
              <SidebarMenuItem>
                <NavLink
                  to="/student"
                  onClick={onCloseMobile}
                  title="Student Portal"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Student Portal</span>}
                </NavLink>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <NavLink
                  to="/instructor"
                  onClick={onCloseMobile}
                  title="Instructor Studio"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Instructor Studio</span>}
                </NavLink>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <NavLink
                  to="/admin"
                  onClick={onCloseMobile}
                  title="Admin Console"
                  className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                >
                  <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span className="truncate">Admin Console</span>}
                </NavLink>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          <SidebarSeparator />

          <SidebarGroup>
            {!isCollapsed && <SidebarGroupLabel>Account</SidebarGroupLabel>}
            <SidebarMenu>
              {!user ? (
                <>
                  <SidebarMenuItem>
                    <NavLink
                      to="/login"
                      onClick={onCloseMobile}
                      title="Sign In"
                      className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                    >
                      <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!isCollapsed && <span className="truncate">Sign In</span>}
                    </NavLink>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <NavLink
                      to="/register"
                      onClick={onCloseMobile}
                      title="Register"
                      className={({ isActive }) => sidebarMenuButtonClasses(isActive, isCollapsed)}
                    >
                      <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!isCollapsed && <span className="truncate">Register</span>}
                    </NavLink>
                  </SidebarMenuItem>
                </>
              ) : (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    type="button"
                    onClick={handleLogout}
                    title="Sign Out"
                    collapsed={isCollapsed}
                  >
                    <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {!isCollapsed && <span className="truncate">Sign Out</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="space-y-2">
          {!isCollapsed ? (
            <div className="space-y-1.5 rounded-md border border-[var(--sidebar-border)] bg-slate-50/70 p-2.5 dark:bg-slate-950/60">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Demo Role</span>
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </div>
              <label
                htmlFor={isMobile ? 'mobile-role-select' : 'sidebar-role-select'}
                className="sr-only"
              >
                Active demo role
              </label>
              <select
                id={isMobile ? 'mobile-role-select' : 'sidebar-role-select'}
                value={activeRole}
                onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                className="h-8 w-full rounded-md border border-[var(--sidebar-border)] bg-white px-2 text-xs font-medium text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-slate-900 dark:text-slate-100"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <SidebarMenuButton
              type="button"
              onClick={onToggleCollapse}
              collapsed
              title={`Active role: ${activeRole}. Expand to switch`}
            >
              <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            </SidebarMenuButton>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={cn(
              'flex h-8 w-full items-center gap-2 rounded-md border border-[var(--sidebar-border)] bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer',
              isCollapsed && 'justify-center px-0'
            )}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
            )}
            {!isCollapsed && (
              <span className="truncate">
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </span>
            )}
          </button>
        </SidebarFooter>
      </div>
    );
  };

  return (
    <>
      <SidebarFrame collapsed={collapsed} inert={mobileOpen}>
        {renderBody(false)}
      </SidebarFrame>

      <Sheet
        id="mobile-navigation"
        open={mobileOpen}
        onOpenChange={(open) => {
          if (!open) onCloseMobile();
        }}
        side="left"
        title="EduCore Workspace"
        hideHeader
        className="border-[var(--sidebar-border)] bg-[var(--sidebar)] text-[var(--sidebar-foreground)]"
      >
        {renderBody(true)}
      </Sheet>
    </>
  );
}
