import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutions';
import { AppLink } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';
import { RevealSection } from '../components/motion';

const DELIVERY_PROCESS = [
  {
    step: '01. Architecture Discovery',
    detail:
      'We audit your current cloud, network, or operational bottlenecks and map an exact scope with fixed deliverables before writing a line of code.',
  },
  {
    step: '02. Sprint Engineering',
    detail:
      'Senior engineers build in transparent two-week sprints with live staging previews, automated test coverage, and zero black-box surprises.',
  },
  {
    step: '03. Security Hardening',
    detail:
      'Every deployment passes OWASP vulnerability checks, least-privilege IAM review, encrypted backup verification, and load benchmarking.',
  },
  {
    step: '04. 24/7 Managed SLA',
    detail:
      'Post-launch, our Dhaka operations desk monitors uptime around the clock with direct engineer escalation at 01796299885.',
  },
];

const STANDARDS = [
  'Full source code & Terraform infrastructure ownership transferred to your organization',
  'ISO 27001 & Bangladesh Bank IT audit-ready security posture by default',
  'Transparent BDT and USD billing with clear milestone sign-offs',
  'Direct access to senior systems architects—never outsourced call centers',
];

export function AboutPage() {
  return (
    <div className="pb-20">
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoSrc}
                alt="TechnoBangla mark"
                referrerPolicy="no-referrer"
                className="w-6 h-6 object-contain"
              />
              <span className="text-xs font-medium tracking-wide text-neutral-500">
                About TechnoBangla
              </span>
            </div>
            <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
              Engineering reliability for{' '}
              <span className="inline-block bg-[#0F4CE8] text-white px-3 py-0.5 leading-[1.05]">
                modern business.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Headquartered in Banani, Dhaka, TechnoBangla partners with growth-stage startups and
              established enterprises to design, deploy, and manage high-availability IT systems.
            </p>
          </div>
        </div>

        <div className="w-full aspect-[16/9] max-h-[500px] overflow-hidden rounded-sm bg-neutral-200 border border-neutral-200">
          <ResilientImage
            src="/images/hero_technobangla_team_1795811112837.jpg"
            alt="TechnoBangla engineering leadership and architects in Dhaka studio"
            fallbackTitle="TechnoBangla Engineering Team"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Delivery Methodology */}
      <RevealSection className="bg-white border-y border-neutral-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium tracking-wide text-neutral-500">How We Work</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Four disciplined phases from audit to uptime.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DELIVERY_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 border border-neutral-200 rounded-lg bg-[#F6F6F7] space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-[#111111]">{item.step}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Standards & Accountability */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              Engineering Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              Built for long-term ownership, never vendor lock-in.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <ul className="space-y-3.5">
              {STANDARDS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#0F4CE8] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center gap-4">
              <AppLink
                to="/solutions"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] rounded-md transition-colors"
              >
                <span>Browse IT Solutions</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F4CE8]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
