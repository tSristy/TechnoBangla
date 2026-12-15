import { useLocation } from 'react-router-dom';
import { SEO } from '../content/site';

/**
 * Per-page <title>, description and canonical URL.
 * (Link-preview tags for Facebook/WhatsApp live in index.html.)
 * React 19 automatically moves these tags into <head>.
 */
export function Seo({ title, description }) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | TechnoBangla` : SEO.defaultTitle;
  const desc = description || SEO.defaultDescription;
  const url = `${SEO.siteUrl.replace(/\/$/, '')}${pathname}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
    </>
  );
}
