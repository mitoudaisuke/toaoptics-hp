import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: `${nirfi.name}™ — 近赤外線蛍光イメージャ | 東亜光学`,
    description: `${nirfi.name}™：コンパクトなポータブル近赤外線蛍光イメージング装置。${nirfi.connection}接続・軽量・低価格で、臨床・研究用途に対応。`,
  },
  hero: {
    badge: 'ポータブル医療イメージング',
    description:
      '近赤外線蛍光イメージャ — リアルタイムの組織可視化を実現する、最も手頃で使いやすい観察装置。',
    primary: '仕様を確認する',
    secondary: 'デモを申し込む',
    alt: 'NIRFI装置',
  },
  features: {
    label: '主な特長',
    title: '必要なものだけを、無駄なく。',
    items: [
      {
        title: `${nirfi.connection}接続`,
        description: `付属の${nirfi.cableM}m${nirfi.connection}ケーブルでPCに接続するだけ。最大約${nirfi.maxCableM}mまで延長可能で、柔軟な配置に対応。`,
        icon: 'Usb',
      },
      {
        title: 'PC直接保存',
        description:
          '画像はPCに直接保存。外部DVDやBlu-rayレコーダーは不要で、ワークフローをシンプルに。',
        icon: 'Download',
      },
      {
        title: '外部モニター出力',
        description: 'PCから外部モニターへの出力も可能。処置中や発表時の大画面観察にも対応。',
        icon: 'Monitor',
      },
      {
        title: '三脚対応',
        description: '一般的な三脚に取り付け可能。固定視野での観察やハンズフリー撮影に対応。',
        icon: 'Tripod',
      },
    ],
  },
  steps: {
    label: '使い方',
    title: 'たった3ステップで開始',
    items: [
      {
        title: '接続する',
        description: `付属の${nirfi.connection}ケーブルでPCに接続。ドライバや設定は一切不要で、すぐに認識されます。`,
      },
      {
        title: 'セットする',
        description: `三脚に取り付けるか、手持ちで対象部位に向けます。${nirfi.maxCableM}mのケーブル長がさまざまな場面に対応。`,
      },
      {
        title: '撮影する',
        description:
          'リアルタイムの近赤外線蛍光画像を撮影。画像はPCに即時保存され、解析・出力が可能。',
      },
    ],
  },
  video: {
    label: '製品デモ動画',
    title: `${nirfi.name}™の使用シーン`,
    description: `実際の臨床・研究シーンでの${nirfi.name}™の動作をご覧ください。`,
    placeholder: '製品動画を近日公開予定',
    hint: 'YouTubeのURLまたは動画ファイルのパスを入力してください',
  },
  specs: {
    label: '製品仕様',
    title: `${nirfi.name}™ 仕様一覧`,
    description: '導入検討・調達計画のための詳細仕様情報。',
    headings: ['項目', '仕様'],
    items: [
      {
        name: '本体重量',
        value: `約${nirfi.weightKg}kg（本体のみ）`,
      },
      {
        name: '総重量（ケース込み）',
        value: `約${nirfi.totalKg}kg`,
      },
      {
        name: '接続方式',
        value: `${nirfi.connection}`,
      },
      {
        name: 'ケーブル長',
        value: `${nirfi.cableM}m（付属）、最大約${nirfi.maxCableM}mまで延長可能`,
      },
      {
        name: '画像保存',
        value: 'PC直接保存（外部レコーダー不要）',
      },
      {
        name: '表示出力',
        value: 'PCモニター／外部モニター出力対応',
      },
      {
        name: '取り付け',
        value: '一般的な三脚マウント対応',
      },
      {
        name: '撮像方式',
        value: '近赤外線蛍光（NIR）',
      },
      {
        name: '電源',
        value: `${nirfi.connection}バスパワー`,
      },
      {
        name: '対応OS',
        value: `${nirfi.os}（詳細はお問い合わせください）`,
      },
      {
        name: '用途',
        value: '研究・専門用途における組織観察および蛍光イメージング',
      },
    ],
    note: '※ 仕様は予告なく変更される場合があります。最新のデータシートはお問い合わせください。',
  },
  gallery: {
    label: 'ギャラリー',
    title: `${nirfi.name}™ フォトギャラリー`,
    alt: [
      'NIRFI正面',
      'NIRFI使用例',
      'NIRFIイメージング出力',
      'NIRFIセットアップ',
      'NIRFIディテール',
      'NIRFIポータブル使用',
    ],
  },
  applications: {
    label: '応用分野',
    title: '臨床・研究での活用事例',
    items: [
      {
        title: '術中イメージング',
        description: '外科処置中の組織灌流・リンパ排液のリアルタイム可視化。',
      },
      {
        title: 'ポイントオブケア',
        description: 'ベッドサイド・外来・医療資源の限られた環境でも使用可能な軽量設計。',
      },
      {
        title: '前臨床研究',
        description: '小動物イメージング・薬物送達追跡・蛍光ガイド下組織解析。',
      },
      {
        title: '血管評価',
        description: 'ICGなどのNIR蛍光剤による非侵襲的な血流評価。',
      },
      {
        title: 'センチネルリンパ節マッピング',
        description: '腫瘍学的処置における蛍光ガイド下センチネルリンパ節同定。',
      },
      {
        title: '教育・研修',
        description:
          '研究室・研修プログラムに導入できる価格帯で、本格的なNIRイメージングを教育現場へ。',
      },
    ],
  },
  cta: {
    title: '実際にご覧になりますか？',
    description: 'デモのご依頼・データシート・価格のお問い合わせは、お気軽にどうぞ。',
    primary: 'お問い合わせ',
    secondary: 'トップに戻る',
    secondaryHref: 'index.html',
  },
} as const;
