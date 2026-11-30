import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/format';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center'
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('space-y-2.5', align === 'center' && 'max-w-2xl')}>
        {eyebrow && (
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl font-normal tracking-[-0.01em] text-[#141413] sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-xl text-sm leading-relaxed text-[#6B655E]">{subtitle}</p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex items-center gap-2 border-b border-[#141413]/40 pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413] transition-colors hover:border-[#B89B6A] hover:text-[#B89B6A]"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
