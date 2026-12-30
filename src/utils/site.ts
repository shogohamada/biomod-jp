import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Lang = 'ja' | 'en';

/** lang に応じて日本語・英語の文言を選ぶ */
export const pick =
  (lang: Lang) =>
  <T>(ja: T, en: T): T =>
    lang === 'en' ? en : ja;

const parts = (d: Date) => [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()] as const;
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const WEEKDAYS = '日月火水木金土';

/** 開催日の表記（.md の日付は時差のない暦日として扱う） */
export const formatDates = (lang: Lang, start: Date, end?: Date): string => {
  const [y, m, d] = parts(start);
  const [, m2, d2] = parts(end ?? start);
  const single = m === m2 && d === d2;
  if (lang === 'en') {
    if (single) return `${MONTHS[m]} ${d}, ${y}`;
    return m === m2 ? `${MONTHS[m]} ${d}–${d2}, ${y}` : `${MONTHS[m]} ${d} – ${MONTHS[m2]} ${d2}, ${y}`;
  }
  if (single) return `${y}年${m + 1}月${d}日（${WEEKDAYS[start.getUTCDay()]}）`;
  return m === m2 ? `${y}年${m + 1}月${d}日〜${d2}日` : `${y}年${m + 1}月${d}日〜${m2 + 1}月${d2}日`;
};

type Symposium = CollectionEntry<'symposium'>;

/** 日程未定，または最終日が今日以降なら「次回」（ビルド時に日本時間で判定） */
export const isUpcoming = ({ data }: Symposium): boolean => {
  const last = data.endDate ?? data.startDate;
  if (!last) return true;
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
  return last.toISOString().slice(0, 10) >= today;
};

export const getSymposia = async () => {
  const all = (await getCollection('symposium', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.year - a.data.year || (b.data.startDate?.valueOf() ?? 0) - (a.data.startDate?.valueOf() ?? 0)
  );
  return { all, upcoming: all.filter(isUpcoming).reverse(), past: all.filter((s) => !isUpcoming(s)) };
};

export const getCompetitions = async () =>
  (await getCollection('competition')).sort((a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf());

export const getFacilities = async () =>
  (await getCollection('facilities')).sort((a, b) => a.data.order - b.data.order);
