import a from './pages-a.js';
import b from './pages-b.js';
import c from './pages-c.js';
import d from './pages-d.js';

export const pages = [...a, ...b, ...c, ...d];

export function pageBySlug(slug) {
  return pages.find((p) => p.slug === slug);
}

/** Plain-text version of an HTML fragment, for JSON-LD and text feeds. */
export function strip(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function faqLd(items) {
  if (!items || !items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  };
}

export function articleLd({ title, description, path, updated }, site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    mainEntityOfPage: site.url + path,
    dateModified: updated,
    datePublished: '2026-12-26',
    inLanguage: 'en',
    author: { '@id': site.url + '/#org' },
    publisher: { '@id': site.url + '/#org' },
  };
}
