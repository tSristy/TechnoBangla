import { Clock, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY } from '../content/site';
import { useLang } from '../lib/i18n';
import { phoneHref } from '../lib/contact';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'bn', label: 'বাংলা' },
];

/** Thin bar above the main menu: contact details + language switch. */
export function TopStrip() {
  const { lang, setLang, L, num } = useLang();

  return (
    <div className="bg-[#111111] text-neutral-300 text-xs">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 min-w-0">
          <a
            href={phoneHref()}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#8FB0FF]" aria-hidden="true" />
            <span>{num(COMPANY.phone)}</span>
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
          >
            <Mail className="w-3.5 h-3.5 text-[#8FB0FF] shrink-0" aria-hidden="true" />
            <span className="truncate">{COMPANY.email}</span>
          </a>
          <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-[#8FB0FF]" aria-hidden="true" />
            <span>{L(COMPANY.hours)}</span>
          </span>
        </div>

        {/* Language switch */}
        <div role="group" aria-label="Language" className="flex items-center shrink-0">
          {LANGUAGES.map((item, i) => {
            const active = lang === item.code;
            return (
              <span key={item.code} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="mx-2 h-3 w-px bg-neutral-600" />}
                <button
                  type="button"
                  lang={item.code}
                  onClick={() => setLang(item.code)}
                  aria-pressed={active}
                  className={`relative py-1 cursor-pointer transition-colors ${
                    active ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="lang-underline"
                      className="absolute left-0 right-0 -bottom-px h-px bg-[#8FB0FF]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
