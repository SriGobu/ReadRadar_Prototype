import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '@/state/AppContext';

const icons = {
  success: <CheckCircle2 size={18} className="text-brand-600" />,
  error: <AlertCircle size={18} className="text-red-500" />,
  info: <Info size={18} className="text-blue-500" />,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-center gap-3 bg-white dark:bg-ink-900 rounded-xl shadow-pop border border-ink-100 dark:border-ink-800 px-4 py-3 animate-slide-in-right"
        >
          {icons[toast.type]}
          <span className="text-sm text-ink-800 dark:text-ink-100 flex-1">{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)} className="text-ink-400 hover:text-ink-600 dark:hover:text-ink-200">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
