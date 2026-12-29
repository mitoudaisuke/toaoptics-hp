import en from './en';
import ja from './ja';

// 公開URLのディレクトリ名と HTML の言語コードは別管理。
export const languages = {
  en: { directory: '', label: 'English', text: en },
  ja: { directory: 'jp', label: '日本語版', text: ja },
};
export type Locale = keyof typeof languages;
export const locales = Object.keys(languages) as Locale[];

export function localeParam(locale: Locale) {
  return languages[locale].directory || undefined;
}

export function homeLink(from: Locale, to: Locale) {
  const root = languages[from].directory ? '../' : '';
  const directory = languages[to].directory;
  return root + (directory ? directory + '/' : '') + 'index.html';
}

export const pages = ['index', 'nirfi', 'about', 'news', 'contact'] as const;
export type Page = (typeof pages)[number];
export interface PageProps {
  locale: Locale;
  // 配布ページは英語の専用URLだけで公開。通常の言語別ルートには追加しない。
  page: Page | 'software';
}
