import { Facebook, Github, Linkedin, Youtube } from 'lucide-react';
import { COMPANY } from '../content/site';
import { CASE_STUDIES } from '../content/caseStudies';
import { useLang } from '../lib/i18n';
import { phoneHref } from '../lib/contact';
import { AppLink } from '../lib/router';

const SOCIAL_ICONS = { facebook: Facebook, linkedin: Linkedin, youtube: Youtube, github: Github };

export function Footer() {
  const { t, L, num } = useLang();
  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/solutions', label: t('nav.solutions') },
    { to: '/portfolio', label: t('nav.portfolio') },
    ...(CASE_STUDIES.length ? [{ to: '/case-studies', label: t('nav.caseStudies') }] : []),
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];
  const socials = Object.entries(COMPANY.social).filter(([, url]) => url);

  return (
    <footer className="bg-[#F6F6F7] border-t border-neutral-200 py-12 pb-24 sm:pb-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <AppLink to="/" className="inline-flex items-center gap-2.5 whitespace-nowrap">
            <img
              src={COMPANY.logo}
              alt={`${COMPANY.name} logo`}
              referrerPolicy="no-referrer"
              className="w-5 h-5 object-contain shrink-0"
            />
            <span className="font-display text-base font-extrabold tracking-tight text-[#111111]">
              {COMPANY.name}
            </span>
          </AppLink>
          <p className="text-xs text-neutral-500">
            {t('footer.tagline', { city: L(COMPANY.city) })} · {t('footer.phone')}:{' '}
            <a
              href={phoneHref()}
              className="text-neutral-800 hover:text-[#0F4CE8] font-medium tabular-nums"
            >
              {num(COMPANY.phone)}
            </a>
          </p>
          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              {socials.map(([key, url]) => {
                const Icon = SOCIAL_ICONS[key];
                return Icon ? (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md text-neutral-500 hover:text-[#111111] hover:bg-neutral-200/70 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ) : null;
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-neutral-500">
          {links.map((link) => (
            <AppLink key={link.to} to={link.to} className="hover:text-[#111111] transition-colors">
              {link.label}
            </AppLink>
          ))}
          <span>{t('footer.rights', { year: num(new Date().getFullYear()) })}</span>
        </div>
      </div>
    </footer>
  );
}
