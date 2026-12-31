import { languageCodes, type Language } from './index';

const copy = {
  title: ['Support the project', 'Wesprzyj projekt', 'Projekt unterstützen', 'Sostieni il progetto', 'プロジェクトを支援'],
  intro: [
    'Desktop-2FA is an independent open-source project focused on autonomy, transparency and offline security. If it helps you, you can support its continued development.',
    'Desktop-2FA to niezależny projekt open source stawiający na autonomię, przejrzystość i bezpieczeństwo offline. Jeśli Ci się przydaje, możesz wesprzeć jego dalszy rozwój.',
    'Desktop-2FA ist ein unabhängiges Open-Source-Projekt mit Fokus auf Autonomie, Transparenz und Offline-Sicherheit. Wenn es dir hilft, kannst du die Weiterentwicklung unterstützen.',
    'Desktop-2FA è un progetto open source indipendente dedicato ad autonomia, trasparenza e sicurezza offline. Se ti è utile, puoi sostenerne lo sviluppo.',
    'Desktop-2FAは、自律性、透明性、オフラインの安全性を重視する独立したオープンソースプロジェクトです。役立つと感じたら、継続的な開発をご支援いただけます。',
  ],
  action: ['Support via', 'Wesprzyj przez', 'Unterstützen über', 'Sostieni tramite', '支援先：'],
  sponsor: [
    'The project README lists support through the Kilo OSS Sponsorship Program.',
    'README projektu wymienia wsparcie w ramach Kilo OSS Sponsorship Program.',
    'Die Projekt-README nennt Unterstützung durch das Kilo OSS Sponsorship Program.',
    'Il README del progetto indica il supporto del Kilo OSS Sponsorship Program.',
    'プロジェクトのREADMEには、Kilo OSS Sponsorship Programによる支援が記載されています。',
  ],
  source: ['Support information in the repository', 'Informacje o wsparciu w repozytorium', 'Informationen zur Unterstützung im Repository', 'Informazioni sul supporto nel repository', 'リポジトリの支援情報'],
} as const;

export function supportCopy(lang: Language) {
  const index = languageCodes.indexOf(lang);
  return (key: keyof typeof copy): string => copy[key][index];
}
