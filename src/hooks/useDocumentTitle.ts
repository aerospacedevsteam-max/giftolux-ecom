import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPANY_DETAILS } from '@/data/company';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentTitle(title: string, description?: string) {
  const { pathname } = useLocation();

  useEffect(() => {
    const hasBrand = title.toUpperCase().includes(COMPANY_DETAILS.brandName);
    const fullTitle = hasBrand ? title : `${title} | ${COMPANY_DETAILS.brandName}`;
    document.title = fullTitle;

    const canonicalUrl = `${COMPANY_DETAILS.website}${pathname === '/' ? '/' : pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('property', 'og:site_name', COMPANY_DETAILS.brandName);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', fullTitle);

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }
  }, [title, description, pathname]);
}
