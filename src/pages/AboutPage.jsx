import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { ABOUT, COMPANY } from '../content/site';
import { useLang } from '../lib/i18n';
import { phoneHref } from '../lib/contact';
import { AppLink } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';
import { PageHeader } from '../components/PageHeader';
import { Seo } from '../components/Seo';
import { RevealSection, Stagger, StaggerItem } from '../components/motion';

export function AboutPage() {
  const { t, L, num } = useLang();

  return (
    <div className="pb-20">
      <Seo title={t('seo.about')} description={L(ABOUT.intro)} />

      <PageHeader
        eyebrow={t('about.eyebrow')}
        titleStart={t('about.titleStart')}
        titleHighlight={t('about.titleHighlight')}
        intro={L(ABOUT.intro)}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-14">
        <div className="w-full aspect-[16/9] max-h-[500px] overflow-hidden rounded-sm bg-neutral-200 border border-neutral-200">
          <ResilientImage
            src={ABOUT.image}
            alt={COMPANY.name}
            fallbackTitle={COMPANY.name}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* How we work */}
      <RevealSection className="bg-white border-y border-neutral-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium tracking-wide text-neutral-500">
                {t('about.processEyebrow')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                {t('about.processTitle')}
              </h2>
            </div>
            <Stagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ABOUT.process.map((item) => (
                <StaggerItem
                  key={item.step.en}
                  className="p-6 border border-neutral-200 rounded-lg bg-[#F6F6F7] space-y-2 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#0F4CE8]/40"
                >
                  <h3 className="font-display text-base font-bold text-[#111111]">
                    {L(item.step)}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{L(item.detail)}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </RevealSection>

      {/* Promise */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              {t('about.standardsEyebrow')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              {t('about.standardsTitle')}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <ul className="space-y-3.5">
              {ABOUT.standards.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#0F4CE8] mt-1 shrink-0" />
                  <span>{L(item)}</span>
                </li>
              ))}
            </ul>
            <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center gap-4">
              <AppLink
                to="/solutions"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] rounded-md transition-colors"
              >
                <span>{t('about.browse')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
              <a
                href={phoneHref()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F4CE8]" />
                <span>{num(COMPANY.phone)}</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
