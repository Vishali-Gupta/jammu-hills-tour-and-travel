import type { ReactNode } from 'react';

type BadgeTone = 'forest' | 'sand' | 'success' | 'danger' | 'neutral';

const TONE_CLASSES: Record<BadgeTone, string> = {
  forest: 'bg-[var(--color-forest)]/10 text-[var(--color-forest)]',
  sand: 'bg-[var(--color-sand)]/30 text-[#6B532B]',
  success: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  danger: 'bg-rose-50 text-rose-800 border border-rose-200',
  neutral: 'bg-stone-100 text-stone-700',
};

export function Badge({
  tone = 'neutral',
  className = '',
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
