import type { Language } from '../i18n';

// Native localized GUI captures from the application repository, version 1.1.0.
export type ScreenshotView = '03-accounts' | '05-qr' | '06-backups' | '09-about';
export function screenshotPath(lang: Language, view: ScreenshotView): string {
  return `/screenshots/windows-1.1.0/${lang}/${view}-${lang}.png`;
}
export const screenshotSource = 'https://github.com/wrogistefan/desktop-2fa/blob/d24b7cb46131b46663ed6581bf01c36ed1e8f141/assets/screenshots/store-1.1.0/localized/README.md';
