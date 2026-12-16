import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

export function SidebarFrame({
  collapsed,
  inert,
  children,
}: {
  collapsed: boolean;
  inert?: boolean;
  children: ReactNode;
}) {
  return (
    <aside
      inert={inert}
      aria-label="Workspace sidebar"
      className={cn(
        'hidden lg:flex shrink-0 flex-col border-r border-[var(--sidebar-border)] bg-[var(--sidebar)] text-[var(--sidebar-foreground)] transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
        collapsed ? 'w-[64px]' : 'w-[240px]'
      )}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {children}
      </div>
    </aside>
  );
}

export function SidebarHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex h-14 shrink-0 items-center border-b border-[var(--sidebar-border)] px-3.5',
        className
      )}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'no-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-2.5 py-3',
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1', className)} {...props} />;
}

export function SidebarGroupLabel({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        'px-2.5 pb-1 text-[11px] font-medium tracking-wide text-slate-400 dark:text-slate-500',
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenu({ className, ...props }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn('flex flex-col gap-0.5', className)} {...props} />;
}

export function SidebarMenuItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li className={cn('list-none', className)} {...props} />;
}

interface SidebarMenuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  collapsed?: boolean;
}

export function sidebarMenuButtonClasses(isActive = false, collapsed = false) {
  return cn(
    'flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer',
    collapsed && 'justify-center px-0',
    isActive
      ? 'bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)] font-semibold'
      : 'text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)]/70 hover:text-[var(--sidebar-accent-foreground)]'
  );
}

export function SidebarMenuButton({
  isActive,
  collapsed,
  className,
  ...props
}: SidebarMenuButtonProps) {
  return (
    <button
      className={cn(sidebarMenuButtonClasses(isActive, collapsed), className)}
      {...props}
    />
  );
}

export function SidebarSeparator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      className={cn('my-1 h-px bg-[var(--sidebar-border)]', className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'mt-auto shrink-0 border-t border-[var(--sidebar-border)] p-2.5',
        className
      )}
      {...props}
    />
  );
}
