import { useEffect } from 'react';
import { Check, Minus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '../lib/i18n';
import { EASE } from './motion';

/**
 * Small pop-up confirming that a solution was added to (or removed from)
 * the quote list, with a button that opens the quote drawer.
 * `toast` = { id, kind: 'added' | 'removed', name, count } or null.
 */
export function QuoteToast({ toast, onClose, onView }) {
  const { t, num } = useLang();

  // Auto-hide after 4 s; restarts only when a new pop-up appears
  const toastId = toast?.id;
  useEffect(() => {
    if (!toastId) return;
    const timer = window.setTimeout(onClose, 4000);
    return () => window.clearTimeout(timer);
  }, [toastId, onClose]);

  return (
    <div
      aria-live="polite"
      className="fixed z-40 bottom-24 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:bottom-6 pointer-events-none"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="pointer-events-auto flex items-center gap-3 sm:min-w-[380px] max-w-[520px] pl-3 pr-2 py-2 rounded-lg bg-[#111111] text-white shadow-[0_18px_40px_-12px_rgba(17,17,17,0.55)]"
          >
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                toast.kind === 'added' ? 'bg-[#0F4CE8]' : 'bg-neutral-600'
              }`}
            >
              {toast.kind === 'added' ? <Check className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
            </span>
            <p className="text-sm leading-snug flex-1 min-w-0">
              {t(toast.kind === 'added' ? 'toast.added' : 'toast.removed', { name: toast.name })}
            </p>
            {toast.count > 0 && (
              <button
                type="button"
                onClick={onView}
                className="shrink-0 px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-[#111111] hover:bg-[#0F4CE8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('toast.view')} ({num(toast.count)})
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t('toast.close')}
              className="shrink-0 p-1.5 rounded-md text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
