import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: `Toa Optics — ${nirfi.name}™ Portable NIR Fluorescence Imager`,
    description: `${nirfi.name}™ by Toa Optics delivers precise near-infrared fluorescence imaging in a compact, palm-sized device. Portable. Affordable. Powerful.`,
  },
  hero: {
    label: 'Near-Infrared Fluorescence Imaging',
    lines: ['Compact.', 'Portable.', 'Powerful.'],
    description: `${nirfi.name}™ enables near‑infrared fluorescence visualization of tissue for surgical guidance, research and training — now palm-sized.`,
    primary: `Explore ${nirfi.name}™`,
    secondary: 'Request a Demo',
    alt: 'NIRFI device',
    scroll: 'Scroll',
  },
  features: {
    label: `Why ${nirfi.name}™`,
    title: 'Designed for the Real World',
    description:
      'Built for clinicians and researchers who need reliable NIR imaging without unnecessary complexity or expense.',
    items: [
      {
        title: 'Plug & Play',
        description: `Connect via ${nirfi.connection} — imaging starts immediately. Plug‑and‑play design minimizes software setup; standard drivers are used.`,
        icon: 'Clock',
      },
      {
        title: 'Ultra Portable',
        description: `Weighs just ~${nirfi.weightKg} kg. Bring it to the bedside, operating room, or field — wherever imaging is needed.`,
        icon: 'Portable',
      },
      {
        title: 'Precise Imaging',
        description:
          'Near-infrared fluorescence technology for high-contrast tissue visualization and vascular assessment.',
        icon: 'Imaging',
      },
      {
        title: 'Affordable',
        description:
          'Designed to be accessible and affordable — without compromising on image quality.',
        icon: 'Layers',
      },
    ],
  },
  spotlight: {
    label: 'Product',
    title: `${nirfi.name}™`,
    description:
      'An affordable and easy‑to‑use NIR fluorescence observation device. Designed for researchers and clinicians who need real-time tissue imaging without the overhead of conventional systems.',
    alt: ['NIRFI in use', 'NIRFI device', 'NIRFI imaging'],
    specs: [
      {
        name: 'Weight',
        value: `~${nirfi.weightKg} kg (device only) / ~${nirfi.totalKg} kg (with case)`,
      },
      {
        name: 'Connectivity',
        value: `${nirfi.connection} (${nirfi.cableM} m cable, extendable to ~${nirfi.maxCableM} m)`,
      },
      {
        name: 'Storage',
        value: 'Direct PC save — no external recorder needed',
      },
      {
        name: 'Mounting',
        value: 'Standard tripod compatible',
      },
    ],
    button: 'View Full Specifications →',
  },
  applications: {
    label: 'Applications',
    title: `Where ${nirfi.name}™ Works`,
    description: 'Versatile enough for the lab, robust enough for the clinic.',
    items: [
      {
        title: 'Surgical Guidance',
        description:
          'Real-time intraoperative visualization of tissue perfusion, lymphatic flow, and vascular anatomy.',
      },
      {
        title: 'Point-of-Care Imaging',
        description:
          'Portable design enables bedside and field use where conventional imaging infrastructure is unavailable.',
      },
      {
        title: 'Preclinical Research',
        description:
          'Ideal for animal model studies, fluorescence-guided dissection, and drug delivery tracking.',
      },
      {
        title: 'Vascular Assessment',
        description:
          'Non-invasive assessment of blood flow and tissue oxygenation using ICG or other NIR fluorophores.',
      },
      {
        title: 'Oncology',
        description: 'Fluorescence-guided tumor margin detection and sentinel lymph node mapping.',
      },
      {
        title: 'Education & Training',
        description:
          'Affordable enough for academic and teaching environments — democratizing NIR imaging education.',
      },
    ],
  },
  news: {
    label: 'News & Events',
    title: 'Latest Updates',
    button: 'View All News',
  },
  cta: {
    title: `Interested in ${nirfi.name}™?`,
    description:
      'Request a product demonstration or reach out to our team for pricing and availability information.',
    primary: 'Request a Demo',
    secondary: 'View Specifications',
    secondaryHref: 'nirfi.html',
    label: 'Get Started',
  },
} as const;
