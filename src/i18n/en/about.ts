import { nirfi } from '../../data/nirfi';
import { company } from '../../data/company';

export default {
  meta: {
    title: `About — ${company.en.name}`,
    description:
      'Toa Optics is a Tokyo-based medical imaging company developing compact, affordable near-infrared fluorescence imaging devices.',
  },
  hero: {
    label: 'About Us',
    title: `${company.en.name}`,
    description:
      'A Tokyo-based deep-tech startup dedicated to making near-infrared fluorescence imaging accessible to clinicians and researchers worldwide.',
  },
  mission: {
    label: 'Our Mission',
    title: 'Democratizing NIR Imaging',
    paragraphs: [
      'Near-infrared fluorescence imaging has long been confined to large hospital systems with the budget for bulky, expensive equipment. Toa Optics exists to change that.',
      "We believe that a surgeon in a regional hospital, a researcher in a university lab, or a clinician in a developing country deserves the same imaging capabilities as the world's leading medical centers.",
      `${nirfi.name}™ is our answer: a palm-sized, ${nirfi.connection}-powered NIR fluorescence imager that makes precision tissue visualization affordable, portable, and genuinely simple to use.`,
    ],
    alt: 'Toa Optics team',
  },
  values: {
    label: 'Our Values',
    title: 'What Drives Us',
    items: [
      {
        title: 'Accessibility',
        description:
          'Advanced imaging technology should not be a privilege. We build products that clinical teams everywhere can afford and use.',
        icon: '🎯',
      },
      {
        title: 'Precision',
        description: `Compact does not mean compromised. Every ${nirfi.name}™ unit is engineered to deliver high‑quality imaging for practical applications.`,
        icon: '🔬',
      },
      {
        title: 'Global Reach',
        description:
          'Based in Tokyo, with eyes on the world. We actively partner with distributors and researchers across continents.',
        icon: '🌏',
      },
    ],
  },
  profile: {
    label: 'Company Profile',
    name: 'Company Name',
    address: 'Location',
    items: [
      {
        name: 'Industry',
        value: 'Medical Devices & Optical Instruments',
      },
      {
        name: 'Product',
        value: `${nirfi.name}™ — Near-Infrared Fluorescence Imager`,
      },
      {
        name: 'Recognition',
        value: 'MINATO Deeptech Startup Program 2025',
      },
      {
        name: 'Global Presence',
        value: 'MEDICA (Germany), Laser World of Photonics (Germany), Japan',
      },
    ],
  },
  cta: {
    title: 'Work With Us',
    description:
      'We welcome partnerships with distributors, researchers, and clinical institutions worldwide.',
    primary: 'Get in Touch',
    secondary: `View ${nirfi.name}™`,
    secondaryHref: 'nirfi.html',
  },
} as const;
