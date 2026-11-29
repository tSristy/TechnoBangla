import { useState } from 'react';
import { CheckCircle2, Phone, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from './motion';
import { COMPANY_INFO, SCALE_MULTIPLIERS, formatSolutionPrice } from '../data/solutions';

export function QuoteDrawer({
  open,
  onClose,
  selectedSolutions,
  onRemoveSolution,
  onClearSolutions,
  scale,
  onChangeScale,
  currency,
  onChangeCurrency,
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  // Rendered through AnimatePresence below so it can slide in/out.

  const factor = SCALE_MULTIPLIERS[scale].factor;

  const oneTimeTotal = selectedSolutions
    .filter((s) => s.billingLabel === 'one-time')
    .reduce((acc, s) => {
      if (currency === 'BDT') {
        return acc + Math.round((s.basePriceBDT * factor) / 1000) * 1000;
      }
      return acc + Math.round((s.basePriceUSD * factor) / 50) * 50;
    }, 0);

  const monthlyTotal = selectedSolutions
    .filter((s) => s.billingLabel === 'monthly')
    .reduce((acc, s) => {
      if (currency === 'BDT') {
        return acc + Math.round((s.basePriceBDT * factor) / 1000) * 1000;
      }
      return acc + Math.round((s.basePriceUSD * factor) / 50) * 50;
    }, 0);

  const symbol = currency === 'BDT' ? '৳' : '$';

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    const trimmedPhone = phone.replace(/[\s-]/g, '');
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    if (trimmedPhone.length < 8 || !/^[+\d]+$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid phone number (e.g. 01796299885).');
      return;
    }

    const referenceCode = `TB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(referenceCode);
    onClearSolutions();
  }

  function handleResetAndClose() {
    setSubmittedRef(null);
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrorMsg('');
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-drawer-title"
          onClick={handleResetAndClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="w-full max-w-lg bg-white h-full overflow-y-auto border-l border-neutral-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <h2
                  id="quote-drawer-title"
                  className="font-display text-xl font-bold tracking-tight text-[#111111]"
                >
                  Solution Proposal Request
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Direct engineering line: {COMPANY_INFO.phoneDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close proposal drawer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-neutral-500 hover:text-[#111111] hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 space-y-6">
              {submittedRef ? (
                <div className="py-10 space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#0F4CE8]">
                      Proposal Reference: {submittedRef}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#111111]">
                      Proposal request received.
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Thank you, {name}. A senior TechnoBangla solutions architect will send your
                      itemized technical proposal and implementation schedule within 4 business
                      hours.
                    </p>
                  </div>
                  <div className="p-4 border border-neutral-200 rounded-md bg-[#F6F6F7] space-y-2">
                    <p className="text-xs font-medium text-neutral-500">
                      Need immediate technical scoping?
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4CE8] hover:underline"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] rounded-md transition-colors cursor-pointer"
                  >
                    Return to Solutions
                  </button>
                </div>
              ) : (
                <>
                  {/* Scale & Currency controls */}
                  <div className="space-y-3 pb-5 border-b border-neutral-200">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-neutral-600">
                        Organization Scale
                      </span>
                      <div className="inline-flex p-0.5 bg-neutral-100 rounded-md">
                        {['BDT', 'USD'].map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => onChangeCurrency(code)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                              currency === code
                                ? 'bg-white text-[#111111] shadow-xs'
                                : 'text-neutral-600 hover:text-[#111111]'
                            }`}
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-neutral-100 rounded-md">
                      {['Startup', 'Growth', 'Enterprise'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => onChangeScale(tier)}
                          className={`py-2 px-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                            scale === tier
                              ? 'bg-white text-[#111111] shadow-xs'
                              : 'text-neutral-600 hover:text-[#111111]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-neutral-500">
                      {SCALE_MULTIPLIERS[scale].label} — {SCALE_MULTIPLIERS[scale].description}
                    </p>
                  </div>

                  {/* Selected Packages */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#111111]">
                        Selected Solutions ({selectedSolutions.length})
                      </h3>
                      {selectedSolutions.length > 0 && (
                        <button
                          type="button"
                          onClick={onClearSolutions}
                          className="text-xs text-neutral-500 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    {selectedSolutions.length === 0 ? (
                      <div className="p-5 border border-dashed border-neutral-300 rounded-md text-sm text-neutral-500">
                        No packages selected yet. You can add solutions from the catalog or submit a
                        custom IT inquiry below.
                      </div>
                    ) : (
                      <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-md">
                        {selectedSolutions.map((sol) => (
                          <div key={sol.id} className="p-4 flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#111111]">
                                {sol.index}. {sol.title}
                              </p>
                              <p className="text-xs text-neutral-500 mt-0.5">
                                {sol.category} · {sol.deliveryWindow}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <div className="text-right">
                                <span className="text-sm font-semibold text-[#111111] tabular-nums">
                                  {formatSolutionPrice(sol, scale, currency)}
                                </span>
                                <span className="block text-[11px] font-mono text-neutral-500">
                                  {sol.billingLabel}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveSolution(sol.id)}
                                aria-label={`Remove ${sol.title}`}
                                className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedSolutions.length > 0 && (
                      <div className="p-4 bg-[#F6F6F7] border border-neutral-200 rounded-md space-y-1.5">
                        {oneTimeTotal > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-600">Estimated Implementation</span>
                            <span className="font-display font-bold text-[#0F4CE8] text-lg tabular-nums">
                              {symbol}
                              {oneTimeTotal.toLocaleString('en-US')}
                            </span>
                          </div>
                        )}
                        {monthlyTotal > 0 && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-600">Recurring Managed Retainer</span>
                            <span className="font-display font-bold text-[#111111] tabular-nums">
                              {symbol}
                              {monthlyTotal.toLocaleString('en-US')}/mo
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Validated Order / Consultation Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 pt-2 border-t border-neutral-200"
                    noValidate
                  >
                    <h3 className="text-sm font-semibold text-[#111111]">Your Contact Details</h3>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="drawer-name"
                          className="block text-xs font-medium text-neutral-700 mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="drawer-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Tasnim Hoque"
                          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="drawer-company"
                          className="block text-xs font-medium text-neutral-700 mb-1"
                        >
                          Company Name
                        </label>
                        <input
                          id="drawer-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Dhaka Logistics Ltd."
                          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="drawer-email"
                          className="block text-xs font-medium text-neutral-700 mb-1"
                        >
                          Work Email *
                        </label>
                        <input
                          id="drawer-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="drawer-phone"
                          className="block text-xs font-medium text-neutral-700 mb-1"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="drawer-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="017XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-notes"
                        className="block text-xs font-medium text-neutral-700 mb-1"
                      >
                        Project Requirements
                      </label>
                      <textarea
                        id="drawer-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share your target launch date, user count, or integration needs..."
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
                    >
                      Request Official Proposal
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
