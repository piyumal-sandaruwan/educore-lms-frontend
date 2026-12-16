import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from '@/src/components/layout/Footer';
import { Sidebar } from '@/src/components/layout/Sidebar';
import { TopBar } from '@/src/components/layout/TopBar';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/src/services/storage';

export function AppLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.SIDEBAR_COLLAPSED, false)
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      writeStorage(STORAGE_KEYS.SIDEBAR_COLLAPSED, next);
      return next;
    });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white focus:translate-y-0">Skip to content</a>
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={closeMobile}
      />
      <div inert={mobileOpen} className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenMobileSidebar={() => setMobileOpen(true)} />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
