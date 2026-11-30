import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '@/data/navigation';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (ANNOUNCEMENTS.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#141413] px-10 py-2.5 text-center text-[#FAF8F5]">
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-4">
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          aria-label="Previous announcement"
          className="hidden text-[#FAF8F5]/60 transition-colors hover:text-[#B89B6A] sm:inline-flex"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <p className="text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px]">
          {ANNOUNCEMENTS[index]}
        </p>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          aria-label="Next announcement"
          className="hidden text-[#FAF8F5]/60 transition-colors hover:text-[#B89B6A] sm:inline-flex"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF8F5]/60 transition-colors hover:text-[#FAF8F5]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
