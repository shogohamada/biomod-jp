export interface Member {
  name: string;
  nameEn?: string;
  note: string;
  noteEn: string;
}

/** BIOMODコンペティション運営委員会 */
export const committee: Member[] = [
  { name: '浜田 省吾', nameEn: 'Shogo Hamada', note: '日本・委員長', noteEn: 'Japan, Chair' },
  { name: 'Shawn Douglas', note: 'アメリカ・アドバイザー', noteEn: 'USA, Advisor' },
  { name: 'Shelley Wickham', note: 'オーストラリア', noteEn: 'Australia' },
  { name: 'Shuwen Guan', note: '中国', noteEn: 'China' },
  { name: 'Manish Gupta', note: 'インド', noteEn: 'India' },
  { name: 'Zhouqing Luo', note: '中国', noteEn: 'China' },
  { name: 'Jonathan Bath', note: 'イギリス', noteEn: 'UK' },
  { name: '佐藤 佑介', nameEn: 'Yusuke Sato', note: '日本', noteEn: 'Japan' },
  { name: 'Víctor Rodríguez García', note: 'メキシコ', noteEn: 'Mexico' },
];

/** 実験ネットワーク 拠点長 */
export const directors: Member[] = [
  { name: '豊田 太郎', nameEn: 'Taro Toyota', note: '東京大学', noteEn: 'The University of Tokyo' },
  { name: '村山 恵司', nameEn: 'Keiji Murayama', note: '名古屋大学', noteEn: 'Nagoya University' },
  { name: '松浦 和則', nameEn: 'Kazunori Matsuura', note: '鳥取大学', noteEn: 'Tottori University' },
  { name: '葛谷 明紀', nameEn: 'Akinori Kuzuya', note: '関西大学', noteEn: 'Kansai University' },
  { name: '村田 智', nameEn: 'Satoshi Murata', note: '東北大学・アドバイザー', noteEn: 'Tohoku University, Advisor' },
];
