import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: 'ニュース・イベント — 東亜光学',
    description: `東亜光学の最新ニュース、展示会参加情報、お知らせ。${nirfi.name}™ポータブルNIR蛍光イメージャの開発メーカー。`,
  },
  hero: {
    label: 'お知らせ',
    title: 'ニュース・イベント',
    description: '展示会出展・プログラム採択・各種お知らせを随時更新しています。',
  },
  cta: {
    title: '展示会でお会いしましょう',
    description: `${nirfi.name}™を実際にご覧になりたい方は、展示会での面談をお気軽にご相談ください。`,
    primary: 'お問い合わせ',
    secondary: `${nirfi.name}™を見る`,
    secondaryHref: 'nirfi.html',
  },
} as const;
