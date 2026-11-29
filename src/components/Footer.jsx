import { COMPANY_INFO } from '../data/solutions';
import { AppLink } from '../lib/router';

export function Footer() {
  return (
    <footer className="bg-[#F6F6F7] border-t border-neutral-200 py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <AppLink to="/" className="inline-flex items-center gap-2.5 whitespace-nowrap">
            <img
              src={COMPANY_INFO.logoSrc}
              alt="TechnoBangla logo"
              referrerPolicy="no-referrer"
              className="w-5 h-5 object-contain shrink-0"
            />
            <span className="font-display text-base font-extrabold tracking-tight text-[#111111]">
              TechnoBangla
            </span>
          </AppLink>
          <p className="text-xs text-neutral-500">
            Enterprise IT Solutions · Banani, Dhaka · Phone:{' '}
            <a
              href={COMPANY_INFO.phoneHref}
              className="text-neutral-800 hover:text-[#0F4CE8] font-medium tabular-nums"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-500">
          <AppLink to="/" className="hover:text-[#111111] transition-colors">
            Home
          </AppLink>
          <AppLink to="/solutions" className="hover:text-[#111111] transition-colors">
            Solutions
          </AppLink>
          <AppLink to="/case-studies" className="hover:text-[#111111] transition-colors">
            Case Studies
          </AppLink>
          <AppLink to="/about" className="hover:text-[#111111] transition-colors">
            About
          </AppLink>
          <AppLink to="/contact" className="hover:text-[#111111] transition-colors">
            Contact
          </AppLink>
          <span>© 2026 TechnoBangla. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
