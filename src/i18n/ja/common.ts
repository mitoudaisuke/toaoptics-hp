import { nirfi } from '../../data/nirfi';

export default {
  logo: '東亜光学',
  navigation: {
    index: 'ホーム',
    nirfi: `${nirfi.name}™`,
    about: '会社概要',
    news: 'ニュース',
    contact: 'お問い合わせ',
  },
  requestInfo: '資料請求',
  menu: 'メニュー',
  footer: {
    description: 'コンパクトで手頃な近赤外線蛍光技術により、医療イメージングの未来を切り拓きます。',
    product: '製品',
    company: '会社情報',
    specs: '仕様',
    applications: '応用分野',
    disclaimer: `${nirfi.name}™は研究・専門用途を目的とした製品です。臨床応用については、各国の規制に従ってください。`,
  },
} as const;
