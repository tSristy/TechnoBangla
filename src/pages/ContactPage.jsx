import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../content/site';
import { SOLUTIONS, PRICING } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { phoneHref, sendMessage, validateContact, whatsappUrl } from '../lib/contact';
import { formatMoney, monthlyAmount, setupAmount } from '../lib/pricing';
import { solutionIndex, solutionNumber } from '../lib/solutions';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { Seo } from '../components/Seo';
import { RevealSection } from '../components/motion';

const inputClass =
  'w-full px-4 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]';
const labelClass = 'block text-xs font-medium text-neutral-700 mb-1.5';
const emptyForm = { name: '', company: '', email: '', phone: '', topic: '', message: '' };

export function ContactPage({ selectedSolutions, size, currency }) {
  const { t, L, lang, num } = useLang();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentChannel, setSentChannel] = useState(null);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(COMPANY.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const error = validateContact(form, t);
    setErrorMsg(error);
    if (error) return;

    const lines = [t('message.greeting'), '', t('message.contactIntro'), ''];
    lines.push(`${t('message.name')}: ${form.name}`);
    if (form.company) lines.push(`${t('message.company')}: ${form.company}`);
    lines.push(`${t('message.phone')}: ${form.phone}`);
    if (form.email) lines.push(`${t('message.email')}: ${form.email}`);
    if (form.topic) lines.push(`${t('message.topic')}: ${form.topic}`);
    if (selectedSolutions.length) {
      lines.push('', `${t('message.size')}: ${L(PRICING.sizes[size].label)}`);
      selectedSolutions.forEach((s) => lines.push(`• ${L(s.title)}`));
    }
    if (form.message) lines.push('', `${t('message.notes')}: ${form.message}`);

    setSentChannel(sendMessage({ subject: t('contact.formTitle'), body: lines.join('\n') }));
  }

  return (
    <div className="pb-20">
      <Seo title={t('seo.contact')} description={t('contact.intro', { phone: COMPANY.phone })} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            {t('contact.eyebrow')}
          </p>
          <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
            {t('contact.titleStart')}{' '}
            <span className="inline-block bg-[#0F4CE8] text-white px-3 py-0.5 leading-[1.05]">
              {t('contact.titleHighlight')}
            </span>
          </h1>
          <p className="text-[15px] text-neutral-600 leading-relaxed pt-1">
            {t('contact.intro', { phone: num(COMPANY.phone) })}
          </p>
        </div>
      </section>

      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 bg-white border border-neutral-200 rounded-lg space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-neutral-200">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-md bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500">{t('contact.directLine')}</p>
                    <a
                      href={phoneHref()}
                      className="font-display text-xl sm:text-2xl font-bold text-[#111111] hover:text-[#0F4CE8] transition-colors tabular-nums"
                    >
                      {num(COMPANY.phone)}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 border border-neutral-200 hover:border-neutral-400 rounded-md transition-colors cursor-pointer shrink-0"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F4CE8]" />
                      <span>{t('contact.copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t('contact.copy')}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-[#111111] border border-neutral-300 rounded-md transition-colors hover:bg-[#25D366] hover:border-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>{t('common.whatsappUs')}</span>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-neutral-500">{t('contact.email')}</p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm font-medium text-[#111111] hover:text-[#0F4CE8] break-all"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">{t('contact.office')}</p>
                  <p className="text-sm font-medium text-[#111111]">{L(COMPANY.address)}</p>
                  <p className="text-xs text-neutral-500 mt-1">{L(COMPANY.hours)}</p>
                </div>
              </div>
            </div>

            {selectedSolutions.length > 0 && (
              <div className="p-6 bg-white border border-neutral-200 rounded-lg space-y-3">
                <h2 className="font-display text-sm font-bold text-[#111111]">
                  {t('contact.attached', { count: selectedSolutions.length })}
                </h2>
                <ul className="divide-y divide-neutral-200 text-xs">
                  {selectedSolutions.map((sol) => {
                    const price =
                      setupAmount(sol, size, currency) ?? monthlyAmount(sol, size, currency);
                    return (
                      <li key={sol.slug} className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-neutral-700 font-medium">
                          {solutionNumber(solutionIndex(sol.slug), num)}. {L(sol.title)}
                        </span>
                        {price != null && (
                          <span className="font-mono text-[#0F4CE8] tabular-nums shrink-0">
                            {formatMoney(price, currency, lang)}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-white border border-neutral-200 rounded-lg">
              {sentChannel ? (
                <div className="py-10 space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#111111]">
                    {t('contact.sentTitle')}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
                    {t('contact.sentText', {
                      channel: sentChannel === 'email' ? t('form.emailApp') : t('form.whatsapp'),
                      phone: num(COMPANY.phone),
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSentChannel(null);
                      setForm(emptyForm);
                    }}
                    className="text-sm font-semibold text-[#0F4CE8] hover:underline cursor-pointer"
                  >
                    {t('contact.another')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#111111]">
                      {t('contact.formTitle')}
                    </h2>
                    <p className="text-xs text-neutral-500 mt-1">{t('contact.formSubtitle')}</p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        {t('form.name')}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={update('name')}
                        placeholder={t('form.namePlaceholder')}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className={labelClass}>
                        {t('form.company')}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={update('company')}
                        placeholder={t('form.companyPlaceholder')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        {t('form.phone')}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder={t('form.phonePlaceholder')}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        {t('form.email')}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder={t('form.emailPlaceholder')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className={labelClass}>
                      {t('contact.topic')}
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={update('topic')}
                      className={`${inputClass} bg-white`}
                    >
                      <option value="">—</option>
                      {SOLUTIONS.map((s) => (
                        <option key={s.slug} value={L(s.title)}>
                          {L(s.title)}
                        </option>
                      ))}
                      <option value={t('contact.topicOther')}>{t('contact.topicOther')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      {t('contact.scope')}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={update('message')}
                      placeholder={t('contact.scopePlaceholder')}
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto py-3 px-8 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
                  >
                    {t('contact.submit')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
