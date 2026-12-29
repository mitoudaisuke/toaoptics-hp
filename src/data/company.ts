// 言語と掲載場所によって異なる住所の改行を保つ。
const postalCode = '106-0044';
const streetNumber = '2-28-1';
const street = `${streetNumber}, Higashi-Azabu`;
const city = 'Minato';
const region = `Tokyo, Japan ${postalCode}`;
const postalLine = `〒${postalCode}`;
const jpAddress = `東京都港区東麻布${streetNumber}`;

export const company = {
  en: {
    name: 'Toa Optics Co., Ltd.',
    footer: `${street}, ${city}, ${region}`,
    profile: [street, `${city}, ${region}`],
    contact: [`${street}, ${city}`, region],
  },
  ja: {
    name: '東亜光学株式会社',
    footer: `${postalLine} ${jpAddress}`,
    profile: [postalLine, jpAddress],
    contact: [postalLine, jpAddress],
  },
};
export const copyrightYear = 2026;
export const replyDays = 3;
export const social = { facebook: '#', instagram: '#' };
