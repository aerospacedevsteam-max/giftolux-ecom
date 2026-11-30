import React from 'react';
import { cn } from '@/utils/format';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'sale' | 'dark';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-[#FAF8F5]/95 text-[#141413] border border-[#DFD8CC]',
    gold: 'bg-[#B89B6A] text-[#FAF8F5]',
    sale: 'bg-[#8C3B3B] text-[#FAF8F5]',
    dark: 'bg-[#141413] text-[#FAF8F5]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em]',
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
