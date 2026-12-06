import type { APIRoute } from 'astro';
import { docs, languageCodes, localPath } from '../i18n';
import { release } from '../data/release';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/docs/', ...docs.map(doc => `/docs/${doc}`)];
  const url = (lang: typeof languageCodes[number], path: string) => new URL(localPath(lang, path), site).href;
  const entries = paths.flatMap(path => languageCodes.map(lang => {
    const alternates = languageCodes.map(code => `<xhtml:link rel="alternate" hreflang="${code}" href="${url(code, path)}" />`).join('');
    return `<url><loc>${url(lang, path)}</loc><lastmod>${release.date}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${url('en', path)}" /></url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
