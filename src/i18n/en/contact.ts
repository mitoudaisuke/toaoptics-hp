import { nirfi } from '../../data/nirfi';
import { replyDays } from '../../data/company';

export default {
  meta: {
    title: 'Contact — Toa Optics',
    description: `Contact Toa Optics to request a demo, pricing, or more information about ${nirfi.name}™.`,
  },
  hero: {
    label: 'Get in Touch',
    title: 'Contact Us',
    description: `We will reply within ${replyDays} business days. We look forward to hearing from you.`,
  },
  info: {
    title: 'How Can We Help?',
    intro:
      "Whether you're interested in a product demonstration, distribution partnership, research collaboration, or general inquiry — please reach out. Our team is happy to assist.",
    address: 'Address',
    email: 'Email',
    emailInfo: 'Please use the form below to contact us',
    response: 'Response Time',
    responseInfo: `Within ${replyDays} business days`,
    social: 'Follow Us',
    site: '日本語サイト',
    siteLabel: 'toaoptics.com',
    href: 'https://toaoptics.com',
  },
  form: {
    title: 'Send Us a Message',
    subject: '【Toa Optics】Website Inquiry',
    intro:
      'We will not use your personal information for purposes other than replying to your inquiry.',
    name: {
      label: 'Name',
      placeholder: 'Your full name',
    },
    email: {
      label: 'Email',
      placeholder: 'your@email.com',
    },
    organization: {
      label: 'Organization',
      placeholder: 'Hospital, university, company…',
    },
    inquiry: {
      label: 'Inquiry Type',
      topics: [
        {
          value: '',
          text: 'Select a topic…',
        },
        {
          value: 'demo',
          text: 'Request a demonstration',
        },
        {
          value: 'pricing',
          text: 'Pricing & availability',
        },
        {
          value: 'distribution',
          text: 'Distribution partnership',
        },
        {
          value: 'research',
          text: 'Research collaboration',
        },
        {
          value: 'other',
          text: 'Other',
        },
      ],
    },
    message: {
      label: 'Message',
      placeholder: 'Tell us how we can help…',
    },
    privacy: 'Your information is protected and will only be used to respond to your inquiry.',
    send: 'Send Message',
    sending: 'Sending...',
    error: 'Something went wrong. Please try again.',
    networkError: 'Network error. Please try again.',
    success: `✓ Thank you! Your message has been sent. We will respond within ${replyDays} business days.`,
    unavailable: 'The contact form is unavailable. Your message has not been sent.',
  },
} as const;
