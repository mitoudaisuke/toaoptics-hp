import { nirfi } from '../../data/nirfi';
import { company } from '../../data/company';

export default {
  meta: {
    title: `会社概要 — ${company.ja.name}`,
    description:
      '東亜光学は、コンパクトで手頃な近赤外線蛍光イメージング装置を開発する東京発のディープテックスタートアップです。',
  },
  hero: {
    label: '会社概要',
    title: `${company.ja.name}`,
    description:
      '近赤外線蛍光イメージングを世界中の臨床家・研究者に届けることを使命とする、東京発のディープテックスタートアップ。',
  },
  mission: {
    label: 'ミッション',
    title: 'NIRイメージングの民主化',
    paragraphs: [
      '近赤外線蛍光イメージングは長らく、高額な機器を導入できる大規模病院だけのものでした。東亜光学は、その常識を変えるために生まれました。',
      '地方病院の外科医も、大学研究室の研究者も、発展途上国の臨床家も――世界の最先端医療センターと同じイメージング能力を持つべきだと、私たちは信じています。',
      `${nirfi.name}™はその答えです。手のひらサイズ・${nirfi.connection}バスパワー駆動のNIR蛍光イメージャで、精密な組織可視化をより手頃に、よりポータブルに、より簡単に。`,
    ],
    alt: '東亜光学チーム',
  },
  values: {
    label: '企業理念',
    title: '私たちが大切にすること',
    items: [
      {
        title: 'アクセシビリティ',
        description:
          '先進のイメージング技術は、一部の人だけのものであってはなりません。どこの医療チームでも導入・使用できる製品を作ります。',
        icon: '🎯',
      },
      {
        title: '精密性',
        description: `コンパクトであることは、性能を妥協することを意味しません。${nirfi.name}™は臨床的に意味ある画質を追求しています。`,
        icon: '🔬',
      },
      {
        title: 'グローバル展開',
        description:
          '東京発、世界へ。各国の代理店・研究機関とのパートナーシップを積極的に推進しています。',
        icon: '🌏',
      },
    ],
  },
  profile: {
    label: '会社情報',
    name: '会社名',
    address: '所在地',
    items: [
      {
        name: '事業分野',
        value: '医療機器・光学機器',
      },
      {
        name: '製品',
        value: `${nirfi.name}™ — 近赤外線蛍光イメージャ`,
      },
      {
        name: '受賞・採択',
        value: 'MINATOディープテックスタートアッププログラム2025',
      },
      {
        name: '国際展開',
        value: 'MEDICA（ドイツ）、Laser World of Photonics（ドイツ）、国内各地',
      },
    ],
  },
  cta: {
    title: 'ご連絡をお待ちしています',
    description: '代理店・販売パートナー・研究機関・医療機関からのお問い合わせを歓迎します。',
    primary: 'お問い合わせ',
    secondary: `${nirfi.name}™を見る`,
    secondaryHref: 'nirfi.html',
  },
} as const;
