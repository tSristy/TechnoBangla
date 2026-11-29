import { Marquee } from './motion';

export function PartnerLogos() {
  return (
    <Marquee speed={32}>
      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" />
          <rect x="13" y="3" width="8" height="8" rx="4" fill="currentColor" opacity="0.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" fill="currentColor" />
        </svg>
        <span className="font-display font-bold tracking-tight text-sm whitespace-nowrap">
          DhakaGrid
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" />
          <path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="font-display font-semibold tracking-tight text-sm whitespace-nowrap">
          BengalPay
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 17L12 5l8 12H4z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display font-bold tracking-tight text-sm whitespace-nowrap">
          Padma Freight
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="6" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="9" cy="12" r="2.5" fill="currentColor" />
        </svg>
        <span className="font-display font-semibold tracking-tight text-sm whitespace-nowrap">
          Sonali Health
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12a7 7 0 0 1 14 0"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M8.5 16.5a3.5 3.5 0 0 1 7 0"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display font-bold tracking-tight text-sm whitespace-nowrap">
          MetroTel
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-700 transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon
            points="12,3 21,8 21,16 12,21 3,16 3,8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display font-semibold tracking-tight text-sm whitespace-nowrap">
          Apex FinTech
        </span>
      </div>
    </Marquee>
  );
}
