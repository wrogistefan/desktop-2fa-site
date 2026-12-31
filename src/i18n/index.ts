import { messages } from './messages';

export const languages = { en: 'English', pl: 'Polski', de: 'Deutsch', it: 'Italiano', ja: '日本語' } as const;
export type Language = keyof typeof languages;
export type Message = keyof typeof messages;
export const languageCodes = Object.keys(languages) as Language[];
export const docs = ['install', 'windows', 'cli', 'security', 'vault', 'ux', 'faq', 'changelog', 'ui-report'] as const;
export type Doc = typeof docs[number];
export const docTitles: Record<Doc, Message> = {
  install: 'install', windows: 'windowsGuide', cli: 'cli', security: 'security', vault: 'vault',
  ux: 'behavior', faq: 'faq', changelog: 'changelog', 'ui-report': 'screenshots',
};
export function getLanguage(path: string): Language {
  const first = path.split('/')[1];
  return languageCodes.includes(first as Language) ? first as Language : 'en';
}
export function localPath(lang: Language, path = '/'): string {
  const [pathname, hash] = path.split('#');
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${lang === 'en' ? '' : `/${lang}`}${normalized}${hash === undefined ? '' : `#${hash}`}`;
}
export function unlocalizedPath(path: string): string {
  return path.replace(/^\/(pl|de|it|ja)(?=\/|$)/, '') || '/';
}
export function translator(lang: Language) {
  const index = languageCodes.indexOf(lang);
  return (key: Message): string => messages[key][index];
}
