import type { ToastMessage } from '../types';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const toneClasses =
    toast.tone === 'success'
      ? 'bg-on-success text-surface border-success'
      : toast.tone === 'warning'
        ? 'bg-warning-container text-on-warning-container border-warning'
        : 'bg-primary text-on-primary border-primary';

  const iconName =
    toast.tone === 'success' ? 'check_circle' : toast.tone === 'warning' ? 'notifications_active' : 'directions';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 left-1/2 z-50 w-[calc(100%-32px)] max-w-[358px] rounded-[12px] border px-md py-sm shadow-lg flex items-center justify-between gap-sm animate-toast-in ${toneClasses}`}
    >
      <div className="flex items-center gap-sm min-w-0">
        <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
          {iconName}
        </span>
        <span className="font-label text-label-sm leading-snug">{toast.text}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="inline-flex items-center justify-center w-6 h-6 rounded-full opacity-80 hover:opacity-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  );
}
