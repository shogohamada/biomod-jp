import type { Lang } from './utils/site';

const pages = {
  ja: [
    { text: 'コンペティション', href: '/competition/' },
    { text: '共有実験拠点ネットワーク', href: '/network/' },
    { text: 'シンポジウム', href: '/symposium/' },
    { text: '出版物', href: '/publications/' },
    { text: 'ニュース', href: '/news/' },
    { text: '研究所について', href: '/about/' },
    { text: '参加・支援', href: '/join/' },
  ],
  en: [
    { text: 'Competition', href: '/en/competition/' },
    { text: 'Facility Network', href: '/en/network/' },
    { text: 'Symposium', href: '/en/symposium/' },
    { text: 'Publications', href: '/en/publications/' },
    { text: 'About', href: '/en/about/' },
    { text: 'Join & Support', href: '/en/join/' },
  ],
};

/** CBI研究機構のサイト */
export const CBIRI_URL = 'https://cbiri.cbi-society.net/';

export const getHeader = (lang: Lang, alternate?: string) => ({
  links: pages[lang],
  actions: [
    lang === 'ja'
      ? { text: 'English', href: alternate ?? '/en/', lang: 'en' }
      : { text: '日本語', href: alternate ?? '/', lang: 'ja' },
  ],
});

export const getFooter = (lang: Lang) => ({
  name: lang === 'ja' ? 'CBI研究機構 生体分子デザイン研究所' : 'Biomolecular Design Institute, CBI Society',
  address:
    lang === 'ja'
      ? '〒226-8501 神奈川県横浜市緑区長津田町4259 G3-53<br />東京科学大学 浜田研究室内<br /><a class="hover:underline" href="mailto:info@biomod.jp">info@biomod.jp</a>　045-924-5643'
      : 'Hamada Lab., Institute of Science Tokyo<br />G3-53, 4259 Nagatsuta-cho, Midori-ku, Yokohama, Kanagawa 226-8501, Japan<br /><a class="hover:underline" href="mailto:info@biomod.jp">info@biomod.jp</a> / +81 (0)45-924-5643',
  links: [
    { title: lang === 'ja' ? '活動' : 'Activities', links: pages[lang].slice(0, 3) },
    {
      title: lang === 'ja' ? '研究所' : 'Institute',
      // フッターでは「ニュース」を「出版物」より先に並べる
      links: pages[lang].slice(3).sort((a, b) => Number(b.href === '/news/') - Number(a.href === '/news/')),
    },
    {
      title: lang === 'ja' ? '関連サイト' : 'Related sites',
      links: [
        { text: 'biomod.net', href: 'https://biomod.net/' },
        { text: lang === 'ja' ? 'CBI研究機構' : 'CBI Research Institute', href: CBIRI_URL },
        { text: lang === 'ja' ? 'CBI学会' : 'CBI Society', href: 'https://cbi-society.org/' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'https://x.com/biomod' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: '/rss.xml' },
  ],
  footNote: `© ${new Date().getFullYear()} Biomolecular Design Institute`,
});
