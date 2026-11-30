import React from 'react';
import { cn } from '@/utils/format';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2A28] border border-[#141413]',
    secondary: 'bg-[#F1ECE4] text-[#141413] hover:bg-[#E7E0D5] border border-[#E7E0D5]',
    outline: 'bg-transparent text-[#141413] border border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F5]',
    gold: 'bg-[#B89B6A] text-[#FAF8F5] hover:bg-[#9E8253] border border-[#B89B6A]',
    ghost: 'bg-transparent text-[#141413] hover:bg-[#F1ECE4]/70 border border-transparent',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-4 py-2.5',
    md: 'px-6 py-3.5',
    lg: 'px-8 py-4',
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
