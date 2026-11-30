import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { cn } from '@/utils/format';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 sm:bottom-8 sm:right-8"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto flex min-w-[280px] max-w-sm items-center justify-between gap-3 border px-4 py-3.5 shadow-sm animate-fade-up',
            toast.variant === 'error'
              ? 'border-[#8C3B3B]/30 bg-[#FAF8F5] text-[#8C3B3B]'
              : 'border-[#DFD8CC] bg-[#141413] text-[#FAF8F5]',
          )}
        >
          <div className="flex items-center gap-2.5">
            {toast.variant === 'success' && (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B89B6A]" />
            )}
            {toast.variant === 'info' && <Info className="h-4 w-4 shrink-0 text-[#B89B6A]" />}
            {toast.variant === 'error' && (
              <AlertCircle className="h-4 w-4 shrink-0 text-[#8C3B3B]" />
            )}
            <span className="text-xs tracking-wide">{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="opacity-70 transition-opacity hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
