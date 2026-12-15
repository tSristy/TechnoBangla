import { ArrowLeft } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { AppLink } from '../lib/router';
import { Seo } from '../components/Seo';

export function NotFoundPage({ title, text, backTo = '/', backLabel }) {
  const { t } = useLang();
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-24 sm:py-32 text-center space-y-4">
      <Seo title={title || t('notFound.title')} />
      <p className="font-mono text-sm text-[#0F4CE8]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
        {title || t('notFound.title')}
      </h1>
      <p className="text-sm text-neutral-600">{text || t('notFound.text')}</p>
      <AppLink
        to={backTo}
        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] rounded-md transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{backLabel || t('notFound.home')}</span>
      </AppLink>
    </section>
  );
}
