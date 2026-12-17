import { useState } from 'react';
import { GraduationCap, Menu, Sun, Moon, LogOut } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Sheet } from '../ui/Sheet';
export function TopBar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const links = [
    ['/', 'Home'],
    ['/courses', 'Courses'],
    ['/tracks', 'Learning tracks'],
  ];
  const navigation = links.map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        'py-3 text-sm font-medium ' +
        (isActive
          ? 'text-blue-600 dark:text-blue-400'
          : 'text-muted-foreground hover:text-foreground')
      }
    >
      {label}
    </NavLink>
  ));
  const signOut = (
    <button
      onClick={async () => {
        setOpen(false);
        await logout();
        navigate('/', { replace: true });
      }}
      className="flex items-center gap-2 py-3 text-sm"
    >
      <LogOut size={16} />
      Sign out
    </button>
  );
  const dashboard = user ? (
    <Link
      to={'/' + user.role}
      onClick={() => setOpen(false)}
      className="font-semibold text-sm text-blue-600 dark:text-blue-400"
    >
      {user.role === 'student' ? 'My learning' : 'Teaching studio'}
    </Link>
  ) : null;
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto max-w-6xl flex items-center gap-3 sm:gap-6 px-4 sm:px-6 lg:px-8 h-18">
          <button aria-label="Open menu" className="lg:hidden" onClick={() => setOpen(true)}>
            <Menu size={21} />
          </button>
          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight sm:text-xl">
            <GraduationCap className="hidden sm:block text-blue-600" />
            EduCore
          </Link>
          <nav className="hidden lg:flex gap-6">{navigation}</nav>
          <button className="ml-auto p-1" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <>
              {dashboard}
              <div className="hidden lg:flex items-center gap-4">
                <span className="rounded-full bg-muted p-2 text-xs font-bold">{user.initials}</span>
                {signOut}
              </div>
            </>
          ) : (
            <>
              <Link className="text-sm font-medium" to="/login">
                Sign in
              </Link>
              <Link
                className="hidden sm:block bg-blue-600 rounded-lg text-sm font-semibold text-white px-4 py-2.5"
                to="/register"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </header>
      <Sheet title="EduCore" side="left" open={open} onOpenChange={setOpen}>
        <nav className="flex flex-col gap-3">
          {navigation}
          {dashboard}
          {user ? (
            signOut
          ) : (
            <Link to="/register" className="text-blue-600" onClick={() => setOpen(false)}>
              Create account
            </Link>
          )}
        </nav>
      </Sheet>
    </>
  );
}
