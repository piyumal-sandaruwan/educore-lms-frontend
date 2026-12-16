import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="page-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        {title}
      </h1>
      <div className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">
        {children}
      </div>
    </div>
  );
}
