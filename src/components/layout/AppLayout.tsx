import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';
import { Footer } from './Footer';
export function AppLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a href="#content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <TopBar />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
