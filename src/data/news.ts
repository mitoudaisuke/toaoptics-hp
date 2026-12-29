import entries from './news.json';
import type { Locale } from '../i18n';

type Article = Record<Locale, Translation> & {
  date: string;
  category: string;
};

interface Translation {
  title: string;
  homeTitle?: string;
  tag: string;
  body: string;
}

const articles: Article[] = entries;
export function listNews(locale: Locale) {
  const formatter = new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  return articles
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((article) => {
      const date = new Date(article.date);
      const text = article[locale];
      if (
        !text?.title ||
        !text.body ||
        !text.tag ||
        !Number.isFinite(date.valueOf()) ||
        date.toISOString().slice(0, 10) !== article.date
      ) {
        throw new Error(`ニュースの日付または翻訳を確認してください (${article.date}, ${locale})`);
      }
      return {
        ...text,
        date: article.date,
        displayDate: formatter.format(date),
        category: article.category,
      };
    });
}
