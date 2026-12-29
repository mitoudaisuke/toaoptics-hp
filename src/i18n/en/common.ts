import { nirfi } from '../../data/nirfi';

export default {
  logo: 'Toa Optics',
  navigation: {
    index: 'Home',
    nirfi: `${nirfi.name}™`,
    about: 'About',
    news: 'News',
    contact: 'Contact',
  },
  requestInfo: 'Request Info',
  menu: 'Menu',
  footer: {
    description:
      'Advancing medical imaging through compact, accessible near-infrared fluorescence technology.',
    product: 'Product',
    company: 'Company',
    specs: 'Specifications',
    applications: 'Applications',
    disclaimer: `${nirfi.name}™ is intended for research and professional use. Regulatory status may vary by country. For clinical applications, consult applicable local regulations.`,
  },
} as const;
