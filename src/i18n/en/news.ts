import { nirfi } from '../../data/nirfi';

export default {
  meta: {
    title: 'News & Events — Toa Optics',
    description: `Latest news, events, and announcements from Toa Optics — makers of the ${nirfi.name}™ portable NIR fluorescence imager.`,
  },
  hero: {
    label: 'Updates',
    title: 'News & Events',
    description: 'Stay up to date with Toa Optics — exhibitions, partnerships, and announcements.',
  },
  cta: {
    title: 'Meet Us at an Event',
    description: `Interested in seeing ${nirfi.name}™ in person? Reach out to arrange a meeting at an upcoming event.`,
    primary: 'Contact Us',
    secondary: `View ${nirfi.name}™`,
    secondaryHref: 'nirfi.html',
  },
} as const;
