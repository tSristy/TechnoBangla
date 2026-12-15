import { PRICING } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { SIZE_KEYS } from '../lib/pricing';

const pill = (active) =>
  `px-2.5 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
    active ? 'bg-white text-[#111111] shadow-xs' : 'text-neutral-600 hover:text-[#111111]'
  }`;

export function CurrencyToggle({ currency, onChange, className = '' }) {
  return (
    <div className={`inline-flex p-0.5 bg-[#F6F6F7] border border-neutral-200 rounded-md ${className}`}>
      {['BDT', 'USD'].map((code) => (
        <button key={code} type="button" onClick={() => onChange(code)} className={pill(currency === code)}>
          {code === 'BDT' ? 'BDT ৳' : 'USD $'}
        </button>
      ))}
    </div>
  );
}

export function SizeToggle({ size, onChange, grid = false, className = '' }) {
  const { L } = useLang();
  return (
    <div
      className={`${grid ? 'grid grid-cols-3 gap-1.5 p-1' : 'inline-flex p-0.5'} bg-[#F6F6F7] border border-neutral-200 rounded-md ${className}`}
    >
      {SIZE_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`${pill(size === key)} ${grid ? 'py-2' : ''}`}
        >
          {L(PRICING.sizes[key].name)}
        </button>
      ))}
    </div>
  );
}
