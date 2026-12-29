import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: `${nirfi.name}™ — Near-Infrared Fluorescence Imager | Toa Optics`,
    description: `${nirfi.name}™: Compact, portable near-infrared fluorescence imaging device. ${nirfi.connection}-connected, lightweight, and affordable for clinical and research use.`,
  },
  hero: {
    badge: 'Portable Medical Imaging',
    description:
      'Near-Infrared Fluorescence Imager — an affordable and user‑friendly observation device for real-time tissue visualization.',
    primary: 'View Specifications',
    secondary: 'Request a Demo',
    alt: 'NIRFI device',
  },
  features: {
    label: 'Key Benefits',
    title: "Everything You Need. Nothing You Don't.",
    items: [
      {
        title: `${nirfi.connection} Connectivity`,
        description: `Simply connect to your PC via the included ${nirfi.cableM} m ${nirfi.connection} cable — extendable to approximately ${nirfi.maxCableM} m for flexible positioning.`,
        icon: 'Usb',
      },
      {
        title: 'Direct PC Storage',
        description:
          'Images save directly to your computer. No external DVD or Blu-ray recorder required — streamlining your workflow.',
        icon: 'Download',
      },
      {
        title: 'External Display',
        description:
          'Output to an external monitor via your PC for large-screen observation during procedures or presentations.',
        icon: 'Monitor',
      },
      {
        title: 'Tripod Compatible',
        description:
          'Mounts on any standard tripod for fixed-field observation, hands-free imaging, and consistent positioning.',
        icon: 'Tripod',
      },
    ],
  },
  steps: {
    label: 'How It Works',
    title: 'Set Up in Three Simple Steps',
    items: [
      {
        title: 'Connect',
        description: `Plug ${nirfi.name}™ into your PC using the included ${nirfi.connection} cable. The device is recognized by your PC with standard drivers — no complex setup required.`,
      },
      {
        title: 'Position',
        description: `Mount on a tripod or handheld. Point at the area of interest. The ${nirfi.maxCableM} m cable reach gives you flexibility in any setting.`,
      },
      {
        title: 'Image',
        description:
          'Capture real-time near-infrared fluorescence imagery. Images save instantly to your PC — ready for analysis or export.',
      },
    ],
  },
  video: {
    label: 'See It in Action',
    title: `${nirfi.name}™ in Use`,
    description: `Watch how ${nirfi.name}™ performs in real clinical and research scenarios.`,
    placeholder: 'Product video coming soon',
    hint: 'Replace this placeholder with your YouTube embed or video file',
  },
  specs: {
    label: 'Technical Specifications',
    title: `${nirfi.name}™ Specifications`,
    description: 'Full technical details for integration planning and procurement.',
    headings: ['Parameter', 'Specification'],
    items: [
      {
        name: 'Device Weight',
        value: `Approx. ${nirfi.weightKg} kg (device only)`,
      },
      {
        name: 'Total Weight (with case)',
        value: `Approx. ${nirfi.totalKg} kg`,
      },
      {
        name: 'Connectivity',
        value: `${nirfi.connection}`,
      },
      {
        name: 'Cable Length',
        value: `${nirfi.cableM} m (included); extendable to approx. ${nirfi.maxCableM} m`,
      },
      {
        name: 'Image Storage',
        value: 'Direct to PC — no external recorder required',
      },
      {
        name: 'Display Output',
        value: 'PC monitor; supports external monitor via PC output',
      },
      {
        name: 'Mounting',
        value: 'Standard tripod mount compatible',
      },
      {
        name: 'Imaging Modality',
        value: 'Near-infrared fluorescence (NIR)',
      },
      {
        name: 'Power Source',
        value: `${nirfi.connection} bus power`,
      },
      {
        name: 'Compatible OS',
        value: `${nirfi.os} (details available on request)`,
      },
      {
        name: 'Intended Use',
        value: 'Tissue observation and fluorescence imaging for research and professional use',
      },
    ],
    note: '* Specifications subject to change without notice. Contact us for the latest datasheet.',
  },
  gallery: {
    label: 'Gallery',
    title: `${nirfi.name}™ in the Field`,
    alt: [
      'NIRFI device front view',
      'NIRFI in use',
      'NIRFI imaging output',
      'NIRFI setup',
      'NIRFI detail',
      'NIRFI portable use',
    ],
  },
  applications: {
    label: 'Applications',
    title: 'Clinical & Research Use Cases',
    items: [
      {
        title: 'Intraoperative Imaging',
        description:
          'Real-time visualization of tissue perfusion and lymphatic drainage during surgical procedures.',
      },
      {
        title: 'Point-of-Care',
        description:
          'Lightweight enough to use at the bedside, in outpatient clinics, or in resource-limited environments.',
      },
      {
        title: 'Preclinical Research',
        description:
          'Small animal imaging, drug delivery tracking, and fluorescence-guided tissue analysis.',
      },
      {
        title: 'Vascular Assessment',
        description:
          'Non-invasive blood flow evaluation using ICG or other NIR fluorescent agents.',
      },
      {
        title: 'Sentinel Node Mapping',
        description:
          'Fluorescence-guided sentinel lymph node identification for oncological procedures.',
      },
      {
        title: 'Academic Training',
        description:
          'Affordable enough to equip teaching labs and training programs with real NIR imaging capability.',
      },
    ],
  },
  cta: {
    title: 'Ready to See the Difference?',
    description: 'Contact our team to request a demonstration, datasheet, or pricing information.',
    primary: 'Contact Us',
    secondary: 'Back to Home',
    secondaryHref: 'index.html',
  },
} as const;
