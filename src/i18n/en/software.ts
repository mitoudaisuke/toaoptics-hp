export const software = {
  meta: {
    title: 'Software',
    description:
      'Download the NIRFI application for evaluation and testing. Manual macOS Apple Silicon and Windows x64 downloads are available from Toa Optics.',
  },
  hero: {
    label: 'Software',
    title: 'Software',
    description:
      'Download the NIRFI application for evaluation and testing on supported macOS Apple Silicon and Windows x64 systems.',
  },
  intro:
    'Desktop software for connecting to NIRFI, viewing near-infrared fluorescence images, and supporting evaluation workflows. This page is the manual download location for current testing builds.',
  status: [
    { label: 'Use', text: 'Evaluation and testing distribution only' },
    { label: 'Medical-device release', text: 'Not a formal medical-device software release' },
    {
      label: 'Signing / notarization',
      text: 'Not signed or notarized yet; intended for evaluation and testing',
    },
  ],
  features: [
    {
      title: 'Settings Retention',
      text: 'App settings should normally remain when replacing the app, assuming the app name and application data path are unchanged.',
    },
    {
      title: 'Manual Replacement',
      text: 'Download the platform-specific asset, replace or extract it manually, then launch NIRFI again.',
    },
    {
      title: 'Download Asset',
      text: 'Use the platform-specific DMG or ZIP asset listed on this page. GitHub source code zip and tar.gz archives are generated source archives, not application distribution assets.',
    },
  ],
  cta: {
    title: 'Questions About NIRFI?',
    description:
      'Contact Toa Optics for evaluation access, device setup, or compatibility questions.',
    primary: 'Contact Us',
    secondary: 'View NIRFI™',
    secondaryHref: 'nirfi.html',
  },
};
