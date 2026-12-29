import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: `東亜光学 — ${nirfi.name}™ ポータブル近赤外線蛍光イメージャ`,
    description: `東亜光学の${nirfi.name}™は、手のひらサイズのコンパクトな近赤外線蛍光イメージング装置です。ポータブル・低価格・高性能。`,
  },
  hero: {
    label: '近赤外線蛍光イメージング',
    lines: ['コンパクト。', 'ポータブル。', 'パワフル。'],
    description: `${nirfi.name}™は、複雑なイメージングからポイントオブケアまで、組織の精密な可視化を実現します。手のひらサイズで、どこへでも。`,
    primary: `${nirfi.name}™を詳しく見る`,
    secondary: 'デモを申し込む',
    alt: 'NIRFI装置',
    scroll: 'スクロール',
  },
  features: {
    label: `${nirfi.name}™の特長`,
    title: '現場のために設計された',
    description:
      '複雑な操作も高いコストも不要。信頼できるNIRイメージングを、臨床現場と研究者のために。',
    items: [
      {
        title: 'すぐに使える',
        description: `${nirfi.connection}で接続するだけでイメージングを開始。ドライバのインストールも設定作業も不要です。`,
        icon: 'Clock',
      },
      {
        title: '超軽量・ポータブル',
        description: `重量わずか約${nirfi.weightKg}kg。ベッドサイド、手術室、フィールドなど、どこでもイメージングが可能。`,
        icon: 'Portable',
      },
      {
        title: '高精度イメージング',
        description: '近赤外線蛍光技術により、組織の高コントラスト可視化と血管評価を実現します。',
        icon: 'Imaging',
      },
      {
        title: '圧倒的なコスパ',
        description:
          '市場で最も手頃なNIR蛍光イメージャ。画質を妥協することなく、低価格を実現しました。',
        icon: 'Layers',
      },
    ],
  },
  spotlight: {
    label: '製品',
    title: `${nirfi.name}™`,
    description:
      '最も手頃で扱いやすいNIR蛍光観察装置。リアルタイムの組織イメージングを、従来システムの煩雑さなしに実現したい研究者・臨床家のために設計されました。',
    alt: ['NIRFI使用例', 'NIRFI装置', 'NIRFIイメージング'],
    specs: [
      {
        name: '重量',
        value: `約${nirfi.weightKg}kg（本体のみ）／約${nirfi.totalKg}kg（専用ケース込み）`,
      },
      {
        name: '接続',
        value: `${nirfi.connection}（付属${nirfi.cableM}mケーブル、最大約${nirfi.maxCableM}mまで延長可能）`,
      },
      {
        name: '保存',
        value: 'PCに直接保存 — 外部レコーダー不要',
      },
      {
        name: '取り付け',
        value: '一般的な三脚に対応',
      },
    ],
    button: '仕様を詳しく見る →',
  },
  applications: {
    label: '応用分野',
    title: `${nirfi.name}™の活用シーン`,
    description: '研究室でも、臨床現場でも。',
    items: [
      {
        title: '術中ガイダンス',
        description: '組織灌流・リンパ流・血管解剖のリアルタイム術中可視化をサポートします。',
      },
      {
        title: 'ポイントオブケア',
        description: 'ポータブル設計により、ベッドサイドや外来、設備の限られた環境での使用も可能。',
      },
      {
        title: '前臨床研究',
        description: '動物モデルイメージング、薬物送達追跡、蛍光ガイド下組織解析に最適。',
      },
      {
        title: '血管評価',
        description: 'ICGなどのNIR蛍光剤を用いた非侵襲的な血流・組織酸素化評価が可能。',
      },
      {
        title: '腫瘍学',
        description: '蛍光ガイド下での腫瘍マージン検出やセンチネルリンパ節マッピングに対応。',
      },
      {
        title: '教育・トレーニング',
        description: '大学や研修機関でも導入できる価格帯で、NIRイメージング教育の普及を支援。',
      },
    ],
  },
  news: {
    label: 'ニュース・イベント',
    title: '最新情報',
    button: 'すべて見る',
  },
  cta: {
    title: `${nirfi.name}™にご興味はありますか？`,
    description: '製品デモのご依頼、価格・在庫のお問い合わせは、お気軽にご連絡ください。',
    primary: 'デモを申し込む',
    secondary: '仕様を確認する',
    secondaryHref: 'nirfi.html',
    label: 'お問い合わせ',
  },
} as const;
