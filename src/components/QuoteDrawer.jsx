import { useState } from 'react';
import { CheckCircle2, Phone, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from './motion';
import { CurrencyToggle, SizeToggle } from './PriceControls';
import { COMPANY } from '../content/site';
import { CATEGORIES, PRICING } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { formatMoney, monthlyAmount, priceHidden, quoteTotals, setupAmount } from '../lib/pricing';
import { phoneHref, sendMessage, validateContact } from '../lib/contact';
import { solutionIndex, solutionNumber } from '../lib/solutions';

const inputClass =
  'w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]';
const labelClass = 'block text-xs font-medium text-neutral-700 mb-1';

export function QuoteDrawer({
  open,
  onClose,
  selectedSolutions,
  onRemoveSolution,
  onClearSolutions,
  size,
  onChangeSize,
  currency,
  onChangeCurrency,
}) {
  const { t, L, lang, num } = useLang();
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', notes: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [sentChannel, setSentChannel] = useState(null);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const totals = quoteTotals(selectedSolutions, size, currency);
  const money = (n) => formatMoney(n, currency, lang);

  function handleSubmit(e) {
    e.preventDefault();
    const error = validateContact(form, t);
    setErrorMsg(error);
    if (error) return;

    const lines = [t('message.greeting'), '', t('message.quoteIntro')];
    selectedSolutions.forEach((s) => lines.push(`• ${L(s.title)}`));
    lines.push('', `${t('message.size')}: ${L(PRICING.sizes[size].label)}`);
    if (totals.setup) lines.push(`${t('message.setup')}: ${money(totals.setup)}`);
    if (totals.monthly) lines.push(`${t('message.monthly')}: ${money(totals.monthly)}${t('common.perMonth')}`);
    lines.push('', `${t('message.name')}: ${form.name}`);
    if (form.company) lines.push(`${t('message.company')}: ${form.company}`);
    lines.push(`${t('message.phone')}: ${form.phone}`);
    if (form.email) lines.push(`${t('message.email')}: ${form.email}`);
    if (form.notes) lines.push('', `${t('message.notes')}: ${form.notes}`);

    const channel = sendMessage({ subject: t('drawer.title'), body: lines.join('\n') });
    setSentChannel(channel);
    onClearSolutions();
  }

  function handleResetAndClose() {
    setSentChannel(null);
    setForm({ name: '', company: '', phone: '', email: '', notes: '' });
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
                  {t('drawer.title')}
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {t('drawer.line', { phone: num(COMPANY.phone) })}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label={t('drawer.close')}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-neutral-500 hover:text-[#111111] hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 space-y-6">
              {sentChannel ? (
                <div className="py-10 space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#111111]">
                      {t('drawer.sentTitle')}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {t('contact.sentText', {
                        channel: sentChannel === 'email' ? t('form.emailApp') : t('form.whatsapp'),
                        phone: num(COMPANY.phone),
                      })}
                    </p>
                  </div>
                  <div className="p-4 border border-neutral-200 rounded-md bg-[#F6F6F7] space-y-2">
                    <p className="text-xs font-medium text-neutral-500">{t('drawer.immediate')}</p>
                    <a
                      href={phoneHref()}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4CE8] hover:underline"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{t('common.call', { phone: num(COMPANY.phone) })}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] rounded-md transition-colors cursor-pointer"
                  >
                    {t('drawer.back')}
                  </button>
                </div>
              ) : (
                <>
                  {/* Size & currency */}
                  <div className="space-y-3 pb-5 border-b border-neutral-200">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-neutral-600">{t('drawer.size')}</span>
                      <CurrencyToggle currency={currency} onChange={onChangeCurrency} />
                    </div>
                    <SizeToggle size={size} onChange={onChangeSize} grid />
                    <p className="text-xs text-neutral-500">
                      {L(PRICING.sizes[size].label)} — {L(PRICING.sizes[size].description)}
                    </p>
                  </div>

                  {/* Selected solutions */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#111111]">
                        {t('drawer.selected', { count: selectedSolutions.length })}
                      </h3>
                      {selectedSolutions.length > 0 && (
                        <button
                          type="button"
                          onClick={onClearSolutions}
                          className="text-xs text-neutral-500 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          {t('drawer.clear')}
                        </button>
                      )}
                    </div>

                    {selectedSolutions.length === 0 ? (
                      <div className="p-5 border border-dashed border-neutral-300 rounded-md text-sm text-neutral-500">
                        {t('drawer.empty')}
                      </div>
                    ) : (
                      <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-md">
                        {selectedSolutions.map((sol) => {
                          const setup = setupAmount(sol, size, currency);
                          const monthly = monthlyAmount(sol, size, currency);
                          return (
                            <div key={sol.slug} className="p-4 flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#111111]">
                                  {solutionNumber(solutionIndex(sol.slug), num)}. {L(sol.title)}
                                </p>
                                <p className="text-xs text-neutral-500 mt-0.5">
                                  {L(CATEGORIES[sol.category])} · {L(sol.deliveryWindow)}
                                </p>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <div className="text-right">
                                  {priceHidden(sol) ? (
                                    <span className="text-xs font-medium text-neutral-600">
                                      {t('common.contactForPricing')}
                                    </span>
                                  ) : (
                                    <>
                                      {setup != null && (
                                        <span className="block text-sm font-semibold text-[#111111] tabular-nums">
                                          {money(setup)}
                                        </span>
                                      )}
                                      {monthly != null && (
                                        <span className="block text-[11px] font-mono text-neutral-500 tabular-nums">
                                          +{money(monthly)}
                                          {t('common.perMonth')}
                                        </span>
                                      )}
                                    </>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onRemoveSolution(sol.slug)}
                                  aria-label={t('drawer.remove', { name: L(sol.title) })}
                                  className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {(totals.setup > 0 || totals.monthly > 0) && (
                      <div className="p-4 bg-[#F6F6F7] border border-neutral-200 rounded-md space-y-1.5">
                        {totals.setup > 0 && (
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-neutral-600">{t('drawer.setupTotal')}</span>
                            <span className="font-display font-bold text-[#0F4CE8] text-lg tabular-nums">
                              {money(totals.setup)}
                            </span>
                          </div>
                        )}
                        {totals.monthly > 0 && (
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-neutral-600">{t('drawer.monthlyTotal')}</span>
                            <span className="font-display font-bold text-[#111111] tabular-nums">
                              {money(totals.monthly)}
                              {t('common.perMonth')}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Contact form */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 pt-2 border-t border-neutral-200"
                    noValidate
                  >
                    <h3 className="text-sm font-semibold text-[#111111]">{t('drawer.yourDetails')}</h3>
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
                        <label htmlFor="drawer-name" className={labelClass}>
                          {t('form.name')}
                        </label>
                        <input
                          id="drawer-name"
                          type="text"
                          value={form.name}
                          onChange={update('name')}
                          placeholder={t('form.namePlaceholder')}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="drawer-company" className={labelClass}>
                          {t('form.company')}
                        </label>
                        <input
                          id="drawer-company"
                          type="text"
                          value={form.company}
                          onChange={update('company')}
                          placeholder={t('form.companyPlaceholder')}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="drawer-phone" className={labelClass}>
                          {t('form.phone')}
                        </label>
                        <input
                          id="drawer-phone"
                          type="tel"
                          value={form.phone}
                          onChange={update('phone')}
                          placeholder={t('form.phonePlaceholder')}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="drawer-email" className={labelClass}>
                          {t('form.email')}
                        </label>
                        <input
                          id="drawer-email"
                          type="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder={t('form.emailPlaceholder')}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="drawer-notes" className={labelClass}>
                        {t('drawer.requirements')}
                      </label>
                      <textarea
                        id="drawer-notes"
                        rows={3}
                        value={form.notes}
                        onChange={update('notes')}
                        placeholder={t('drawer.requirementsPlaceholder')}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
                    >
                      {t('drawer.submit')}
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
