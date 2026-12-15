import { ArrowLeft, ArrowUpRight, Check, MonitorPlay, Phone, Plus } from 'lucide-react';
import { COMPANY } from '../content/site';
import { CATEGORIES, SOLUTIONS } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { phoneHref, whatsappUrl } from '../lib/contact';
import { formatMoney, monthlyAmount, priceHidden, setupAmount } from '../lib/pricing';
import { AppLink } from '../lib/router';
import { getSolution, solutionIndex, solutionNumber } from '../lib/solutions';
import { CurrencyToggle, SizeToggle } from '../components/PriceControls';
import { Screenshot } from '../components/Screenshot';
import { VideoPlayer } from '../components/Video';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { NotFoundPage } from './NotFoundPage';
import { ProjectCard } from './PortfolioPage';
import { PORTFOLIO } from '../content/portfolio';
import { Seo } from '../components/Seo';
import { Reveal, RevealSection, Stagger, StaggerItem } from '../components/motion';

export function SolutionDetailPage({
  slug,
  size,
  onChangeSize,
  currency,
  onChangeCurrency,
  selectedIds,
  onToggleSelect,
  onOpenQuote,
}) {
  const { t, L, lang, num } = useLang();
  const solution = getSolution(slug);

  if (!solution) {
    return (
      <NotFoundPage
        title={t('detail.notFound')}
        text={t('detail.notFoundText')}
        backTo="/solutions"
        backLabel={t('detail.back')}
      />
    );
  }

  const isSelected = selectedIds.includes(solution.slug);
  const setup = setupAmount(solution, size, currency);
  const monthly = monthlyAmount(solution, size, currency);
  const number = solutionNumber(solutionIndex(solution.slug), num);
  const title = L(solution.title);
  const related = SOLUTIONS.filter((s) => s.slug !== solution.slug)
    .sort((x, y) => (y.category === solution.category) - (x.category === solution.category))
    .slice(0, 2);
  const screenshots = solution.demo?.screenshots ?? [];
  const showDemo = solution.demo?.enabled;
  // Projects that used this solution; ones with real images first
  const projects = PORTFOLIO.filter((p) => p.solution === solution.slug)
    .sort((a, b) => Boolean(b.cover) - Boolean(a.cover))
    .slice(0, 3);

  return (
    <div className="pb-20">
      <Seo title={title} description={L(solution.summary)} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <AppLink
          to="/solutions"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('detail.allSolutions')}</span>
        </AppLink>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main content */}
          <div className="lg:col-span-7 space-y-10 min-w-0">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span>{L(CATEGORIES[solution.category])}</span>
                <span aria-hidden="true">·</span>
                <span>{L(solution.deliveryWindow)}</span>
                <span aria-hidden="true">·</span>
                <span>{L(solution.guarantee)}</span>
              </div>
              <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-balance">
                {number}. {title}
              </h1>
              <p className="text-base text-neutral-600 leading-relaxed">{L(solution.summary)}</p>
            </div>

            {/* Promo video (content/solutions.js → video) */}
            {solution.video && (
              <Reveal className="pt-8 border-t border-neutral-200 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  {t('detail.video')}
                </h2>
                <VideoPlayer src={solution.video} title={title} />
              </Reveal>
            )}

            {/* Screenshots gallery (content/solutions.js → demo.screenshots).
                With a video and no screenshots yet, the placeholder is skipped. */}
            {showDemo && (screenshots.length > 0 || !solution.video) && (
              <Reveal className="pt-8 border-t border-neutral-200 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  {t('detail.screenshots')}
                </h2>
                {screenshots.length > 0 ? (
                  <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {screenshots.map((src, i) => (
                      <StaggerItem key={src} className={i === 0 ? 'sm:col-span-2' : ''}>
                        <Screenshot src={src} alt={`${title} — ${i + 1}`} label={title} seed={i} />
                      </StaggerItem>
                    ))}
                  </Stagger>
                ) : (
                  <Screenshot label={title} alt={title} seed={solutionIndex(solution.slug)} />
                )}
              </Reveal>
            )}

            <div className="pt-8 border-t border-neutral-200 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {t('detail.overview')}
              </h2>
              <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                {L(solution.overview)}
              </p>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {t('detail.deliverables')}
              </h2>
              <ul className="space-y-3">
                {solution.deliverables.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700"
                  >
                    <Check className="w-4 h-4 text-[#0F4CE8] mt-1 shrink-0" />
                    <span>{L(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {t('detail.idealFor')}
              </h2>
              <ul className="space-y-2.5">
                {solution.idealFor.map((item) => (
                  <li
                    key={item.en}
                    className="text-sm text-neutral-600 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-[#0F4CE8] font-bold">—</span>
                    <span>{L(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {t('detail.milestones')}
              </h2>
              <div className="bg-white border border-neutral-200 rounded-lg divide-y divide-neutral-200">
                {solution.milestones.map((m) => (
                  <div
                    key={m.phase.en}
                    className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 text-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-[#0F4CE8] w-24 shrink-0">
                      {L(m.phase)}
                    </span>
                    <span className="text-neutral-700">{L(m.detail)}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="pt-4 text-xs text-neutral-500">
              {t('common.technologies')}:{' '}
              <span className="text-neutral-900 font-medium">{solution.stack.join(' · ')}</span>
            </p>
          </div>

          {/* Sticky pricing card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-neutral-500">
                  {t('detail.configure')}
                </span>
                <CurrencyToggle currency={currency} onChange={onChangeCurrency} />
              </div>
              <SizeToggle size={size} onChange={onChangeSize} grid />

              <div className="pt-2 pb-4 border-b border-neutral-200 space-y-4">
                {priceHidden(solution) ? (
                  <p className="font-display text-2xl font-bold text-[#111111]">
                    {t('common.contactForPricing')}
                  </p>
                ) : (
                  <>
                    <div>
                      <p className="text-xs text-neutral-500">{t('detail.setup')}</p>
                      <p className="font-display text-4xl font-bold text-[#0F4CE8] tabular-nums mt-1">
                        {setup != null
                          ? formatMoney(setup, currency, lang)
                          : t('common.noSetupFee')}
                      </p>
                    </div>
                    {monthly != null && (
                      <div className="flex items-baseline justify-between gap-3 p-3 rounded-md bg-[#F6F6F7] border border-neutral-200">
                        <span className="text-xs text-neutral-600">{t('detail.monthly')}</span>
                        <span className="font-display text-lg font-bold text-[#111111] tabular-nums">
                          {formatMoney(monthly, currency, lang)}
                          <span className="font-mono text-xs font-normal text-neutral-500">
                            {t('common.perMonth')}
                          </span>
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!isSelected) onToggleSelect(solution.slug);
                    onOpenQuote();
                  }}
                  className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
                >
                  {isSelected ? t('detail.proceed') : t('detail.addAndRequest')}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSelect(solution.slug)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors cursor-pointer"
                >
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4 text-[#0F4CE8]" />
                      <span>{t('detail.selectedRemove')}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>{t('detail.addBasket')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-neutral-200 space-y-2">
                <p className="text-xs text-neutral-500">{t('detail.preferTalk')}</p>
                <a
                  href={phoneHref()}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0F4CE8]" />
                  <span>{t('common.call', { phone: num(COMPANY.phone) })}</span>
                </a>
              </div>
            </div>

            {/* Book a demo */}
            {showDemo && (
              <div className="relative overflow-hidden bg-[#0B0F1A] text-white rounded-lg p-6 sm:p-7 space-y-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#0F4CE8]/40 blur-3xl"
                />
                <div className="relative flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0F4CE8]">
                    <MonitorPlay className="w-5 h-5" />
                  </span>
                  <h2 className="font-display text-lg font-bold">{t('detail.demoTitle')}</h2>
                </div>
                <p className="relative text-sm text-neutral-300 leading-relaxed">
                  {t('detail.demoText')}
                </p>
                <a
                  href={whatsappUrl(t('detail.demoMessage', { solution: title }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-[#111111] bg-white hover:bg-[#25D366] hover:text-white rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t('common.bookDemo')}</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Portfolio projects built with this solution (portfolio.js → solution) */}
      {projects.length > 0 && (
        <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-12 border-t border-neutral-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              {t('detail.projects')}
            </h2>
            <AppLink
              to="/portfolio"
              className="text-xs font-medium text-neutral-600 hover:text-[#0F4CE8] inline-flex items-center gap-1"
            >
              <span>{t('home.portfolioAll')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </AppLink>
          </div>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} index={PORTFOLIO.indexOf(project)} />
              </StaggerItem>
            ))}
          </Stagger>
        </RevealSection>
      )}

      {/* Related */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 border-t border-neutral-200">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-xl font-bold text-[#111111]">{t('detail.related')}</h2>
          <AppLink
            to="/solutions"
            className="text-xs font-medium text-neutral-600 hover:text-[#0F4CE8] inline-flex items-center gap-1"
          >
            <span>{t('detail.allLink')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {related.map((item) => (
            <AppLink
              key={item.slug}
              to={`/solutions/${item.slug}`}
              className="group p-6 bg-white border border-neutral-200 hover:border-neutral-400 rounded-lg transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.3)] flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-neutral-500 mb-2">
                  {L(CATEGORIES[item.category])} · {L(item.deliveryWindow)}
                </p>
                <h3 className="font-display text-lg font-bold text-[#111111] group-hover:text-[#0F4CE8] transition-colors">
                  {solutionNumber(solutionIndex(item.slug), num)}. {L(item.title)}
                </h3>
                <p className="text-sm text-neutral-600 mt-2">{L(item.summary)}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F4CE8]">
                <span>{t('detail.inspect')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </AppLink>
          ))}
        </div>
      </RevealSection>
    </div>
  );
}
