import { motion } from 'motion/react';
import { WHATSAPP } from '../content/site';
import { useLang } from '../lib/i18n';
import { whatsappUrl } from '../lib/contact';

export function WhatsAppIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16.004 3C8.833 3 3 8.832 3 16.002c0 2.293.6 4.533 1.74 6.508L3 29l6.65-1.71a12.96 12.96 0 0 0 6.352 1.66h.005C23.175 28.95 29 23.118 29 15.948 29 8.78 23.175 3 16.004 3Zm0 23.756h-.004a10.75 10.75 0 0 1-5.48-1.5l-.393-.233-3.947 1.014 1.053-3.85-.256-.395a10.71 10.71 0 0 1-1.646-5.79c0-5.93 4.826-10.756 10.677-10.756 2.873 0 5.573 1.12 7.604 3.152a10.68 10.68 0 0 1 3.146 7.6c-.003 5.93-4.826 10.758-10.754 10.758Zm5.896-8.053c-.323-.162-1.912-.943-2.209-1.05-.296-.108-.512-.162-.727.162-.216.323-.835 1.05-1.023 1.266-.189.216-.377.243-.7.081-.324-.162-1.366-.503-2.602-1.605-.962-.858-1.611-1.917-1.8-2.24-.188-.324-.02-.499.142-.66.145-.145.323-.378.485-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.727-1.753-.997-2.4-.262-.63-.529-.545-.727-.555l-.62-.011a1.19 1.19 0 0 0-.862.405c-.296.323-1.131 1.105-1.131 2.697 0 1.59 1.158 3.128 1.32 3.344.161.216 2.28 3.48 5.523 4.88.772.333 1.374.532 1.844.681.775.246 1.48.211 2.037.128.621-.093 1.912-.782 2.182-1.536.27-.755.27-1.402.188-1.537-.08-.135-.296-.216-.62-.378Z" />
    </svg>
  );
}

/**
 * Floating WhatsApp button — black & white by default, original WhatsApp
 * green on hover / keyboard focus.
 */
export function WhatsAppButton() {
  const { t, L } = useLang();
  if (!WHATSAPP.enabled) return null;

  return (
    <motion.a
      href={whatsappUrl(L(WHATSAPP.defaultMessage))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.label')}
      title={t('whatsapp.label')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1.2 }}
      whileTap={{ scale: 0.92 }}
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-white text-[#111111] border border-neutral-300 shadow-[0_10px_30px_-10px_rgba(17,17,17,0.35)] transition-[background-color,color,border-color,transform,box-shadow] duration-300 hover:bg-[#25D366] hover:text-white hover:border-[#25D366] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(37,211,102,0.65)] focus-visible:outline-none focus-visible:bg-[#25D366] focus-visible:text-white focus-visible:border-[#25D366] focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      {/* Soft pulse ring — grey, turns green on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-neutral-400 group-hover:border-[#25D366] animate-[wa-pulse_2.8s_ease-out_infinite]"
      />
      <WhatsAppIcon className="relative w-7 h-7" />
    </motion.a>
  );
}
