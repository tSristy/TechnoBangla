import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, formatSolutionPrice } from '../data/solutions';
import { RevealSection } from '../components/motion';

export function ContactPage({ selectedSolutions, scale, currency }) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Cloud & DevOps');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (cleanedPhone.length < 8 || !/^[+\d]+$/.test(cleanedPhone)) {
      setErrorMsg('Please enter a valid phone number (e.g. 01796299885).');
      return;
    }

    setSubmittedRef(`TB-${Math.floor(100000 + Math.random() * 900000)}`);
  }

  return (
    <div className="pb-20">
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            Contact &amp; Sales Desk
          </p>
          <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
            Speak directly with a{' '}
            <span className="inline-block bg-[#0F4CE8] text-white px-3 py-0.5 leading-[1.05]">
              solutions architect.
            </span>
          </h1>
          <p className="text-[15px] text-neutral-600 leading-relaxed pt-1">
            Call our Dhaka engineering hotline at{' '}
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-semibold text-[#111111] hover:text-[#0F4CE8] underline tabular-nums"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>{' '}
            for immediate infrastructure, ERP, or security scoping, or send your brief below.
          </p>
        </div>
      </section>

      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 bg-white border border-neutral-200 rounded-lg space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-neutral-200">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-md bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">Direct Sales &amp; Engineering Line</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-display text-2xl font-bold text-[#111111] hover:text-[#0F4CE8] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 border border-neutral-200 rounded-md hover:border-neutral-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F4CE8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-medium text-[#111111] hover:text-[#0F4CE8] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Dhaka Studio</p>
                  <p className="text-sm font-medium text-[#111111]">{COMPANY_INFO.address}</p>
                  <p className="text-xs text-neutral-500 mt-1">{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>

            {selectedSolutions.length > 0 && (
              <div className="p-6 bg-white border border-neutral-200 rounded-lg space-y-3">
                <h2 className="font-display text-sm font-bold text-[#111111]">
                  Attached Solutions from Your Basket ({selectedSolutions.length})
                </h2>
                <ul className="divide-y divide-neutral-200 text-xs">
                  {selectedSolutions.map((sol) => (
                    <li key={sol.id} className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-neutral-700 font-medium">
                        {sol.index}. {sol.title}
                      </span>
                      <span className="font-mono text-[#0F4CE8] tabular-nums shrink-0">
                        {formatSolutionPrice(sol, scale, currency)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Consultation Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-white border border-neutral-200 rounded-lg">
              {submittedRef ? (
                <div className="py-10 space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#0F4CE8]/10 text-[#0F4CE8] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-mono text-[#0F4CE8]">Reference ID: {submittedRef}</p>
                  <h2 className="font-display text-2xl font-bold text-[#111111]">
                    Consultation request confirmed.
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
                    Thank you, {name}. A senior TechnoBangla solutions architect will contact you at{' '}
                    {phone} regarding {topic} within 4 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setCompany('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-4 py-2 text-sm font-semibold text-[#111111] border border-neutral-300 rounded-md hover:border-[#111111] transition-colors cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#111111]">
                      Schedule a Discovery Call
                    </h2>
                    <p className="text-xs text-neutral-500 mt-1">
                      Tell us about your scope and a lead engineer will respond the same business
                      day.
                    </p>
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
                      <label
                        htmlFor="page-contact-name"
                        className="block text-xs font-medium text-neutral-700 mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="page-contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="page-contact-company"
                        className="block text-xs font-medium text-neutral-700 mb-1"
                      >
                        Organization
                      </label>
                      <input
                        id="page-contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name"
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="page-contact-email"
                        className="block text-xs font-medium text-neutral-700 mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="page-contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="page-contact-phone"
                        className="block text-xs font-medium text-neutral-700 mb-1"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="page-contact-phone"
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
                      htmlFor="page-contact-topic"
                      className="block text-xs font-medium text-neutral-700 mb-1"
                    >
                      Solution Focus
                    </label>
                    <select
                      id="page-contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                    >
                      <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                      <option value="Custom Software & ERP">Custom Software &amp; ERP</option>
                      <option value="Cybersecurity & Audit">Cybersecurity &amp; Audit</option>
                      <option value="Managed IT & Support">Managed IT &amp; Support</option>
                      <option value="Commerce & Payments">Commerce &amp; Payments</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="page-contact-message"
                      className="block text-xs font-medium text-neutral-700 mb-1"
                    >
                      Project Scope &amp; Timeline
                    </label>
                    <textarea
                      id="page-contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, user count, and desired timeline..."
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:border-[#0F4CE8] focus:ring-1 focus:ring-[#0F4CE8]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
                  >
                    Submit Consultation Request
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
