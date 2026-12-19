import type { ReactNode } from 'react';

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[var(--color-border)] p-8 sm:p-12 text-center shadow-card">
      <h3 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
        {title}
      </h3>
      <p className="text-sm text-[var(--color-muted)] max-w-md mx-auto mt-2 leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center gap-3">{action}</div>}
    </div>
  );
}
