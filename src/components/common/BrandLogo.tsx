import { cn } from '@/utils/format';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'compact';
  tone?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({
  variant = 'header',
  tone = 'dark',
  className,
}: BrandLogoProps) {
  const isLight = tone === 'light';
  const textColor = isLight ? 'text-[#FAF8F5]' : 'text-[#141413]';
  const crestBg = isLight ? '#1C1B19' : '#141413';

  return (
    <span className={cn('inline-flex items-center gap-2.5 sm:gap-3', className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className={cn(
          'shrink-0',
          variant === 'footer'
            ? 'h-10 w-10'
            : variant === 'compact'
              ? 'h-7 w-7'
              : 'h-7 w-7 sm:h-9 sm:w-9',
        )}
      >
        <rect width="40" height="40" fill={crestBg} />
        <rect x="2.5" y="2.5" width="35" height="35" stroke="#B89B6A" strokeWidth="1" />
        <rect
          x="5.5"
          y="5.5"
          width="29"
          height="29"
          stroke="#B89B6A"
          strokeWidth="0.5"
          strokeOpacity="0.45"
        />
        <text
          x="20"
          y="22.5"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#FAF8F5"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="15"
          fontWeight="500"
          letterSpacing="1.2"
        >
          SG
        </text>
      </svg>

      <span className="flex flex-col text-left">
        <span
          className={cn(
            'font-serif font-medium uppercase leading-none whitespace-nowrap',
            textColor,
            variant === 'footer'
              ? 'text-lg tracking-[0.18em] sm:text-xl'
              : variant === 'compact'
                ? 'text-xs tracking-[0.14em]'
                : 'text-[11px] tracking-[0.12em] sm:text-base sm:tracking-[0.18em] xl:text-lg xl:tracking-[0.2em]',
          )}
        >
          SHREE GOVIND PURCHASE
        </span>
        {variant !== 'compact' && (
          <span
            className={cn(
              'uppercase text-[#B89B6A]',
              variant === 'footer'
                ? 'mt-1.5 text-[9px] tracking-[0.28em]'
                : 'mt-1 hidden text-[8px] tracking-[0.3em] sm:block',
            )}
          >
            {variant === 'footer'
              ? 'British Luxury Fashion & Fine Accessories'
              : 'London · Fine Goods'}
          </span>
        )}
      </span>
    </span>
  );
}
