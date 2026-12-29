import { nirfi } from '../../data/nirfi';
import { replyDays } from '../../data/company';

export default {
  meta: {
    title: 'お問い合わせ — 東亜光学',
    description: `${nirfi.name}™のデモ・価格・資料請求など、お気軽にお問い合わせください。`,
  },
  hero: {
    label: 'ご連絡',
    title: 'お問い合わせ',
    description: `お問い合わせいただいてから${replyDays}営業日以内にご返信いたします。`,
  },
  info: {
    title: 'どのようなご用件でも',
    intro:
      '製品デモのご依頼、販売代理店のご相談、共同研究のご提案、一般的なお問い合わせなど、何でもお気軽にご連絡ください。',
    address: '所在地',
    email: 'メール',
    emailInfo: '下記フォームよりお問い合わせください',
    response: '返信目安',
    responseInfo: `${replyDays}営業日以内`,
    social: 'SNS',
    site: '英語サイト',
    siteLabel: 'English Site',
    href: '../index.html',
  },
  form: {
    title: 'お問い合わせフォーム',
    subject: '【東亜光学HP】お問い合わせ',
    intro: 'ご入力いただいた個人情報は、お問い合わせへの返信以外の目的には使用いたしません。',
    name: {
      label: 'お名前',
      placeholder: '山田 太郎',
    },
    email: {
      label: 'メールアドレス',
      placeholder: 'example@email.com',
    },
    organization: {
      label: '所属機関・会社名',
      placeholder: '病院、大学、企業名など',
    },
    inquiry: {
      label: 'お問い合わせ内容',
      topics: [
        {
          value: '',
          text: '選択してください',
        },
        {
          value: 'demo',
          text: '製品デモのご依頼',
        },
        {
          value: 'pricing',
          text: '価格・在庫について',
        },
        {
          value: 'distribution',
          text: '販売代理店のご相談',
        },
        {
          value: 'research',
          text: '共同研究のご提案',
        },
        {
          value: 'other',
          text: 'その他',
        },
      ],
    },
    message: {
      label: 'メッセージ',
      placeholder: 'ご質問・ご要望をご記入ください',
    },
    privacy: 'ご入力いただいた個人情報は適切に管理し、お問い合わせへの返信のみに使用いたします。',
    send: '送信する',
    sending: 'Sending...',
    error: 'Something went wrong. Please try again.',
    networkError: 'Network error. Please try again.',
    success: `✓ お問い合わせを受け付けました。${replyDays}営業日以内にご返信いたします。`,
    unavailable: 'お問い合わせフォームは現在ご利用いただけません。送信は行われていません。',
  },
} as const;
