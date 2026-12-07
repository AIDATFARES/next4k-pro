/**
 * Next4K: central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Next4K.
 */

export const site = {
  name: 'Next4K',
  shortName: 'Next4K',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Next 4K', 'Next4K IPTV', 'Next 4K IPTV', 'Next4K TV', 'next4k.pro'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="..." value:
   *  - google: Search Console, HTML tag
   *  - bing:   Bing Webmaster Tools, msvalidate.01
   *  - yandex: Yandex Webmaster, meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.next4k.pro',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'The 4K IPTV subscription with a free trial, built for the USA, Canada and Europe.',
  description:
    'Next4K is the best IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series in 4K, a free trial and 24/7 support.',
  ogImage: '/og/next4k-share.png',
  themeColor: '#ffffff',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://...' }
};

/**
 * Confirmed business facts. `null` = unconfirmed, hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Next4K, I would like some details about your IPTV plans.',
  header: 'Hello Next4K, I have a question before I order.',
  support: 'Hello Next4K, I need a hand with my setup.',
  help: (topic) => `Hello Next4K, I read "${topic}" in the help centre and I still need assistance.`,
  installation: (device) => `Hello Next4K, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Next4K, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Next4K, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hello Next4K, can you confirm that the channels I follow are in your line-up?',
  category: (name) => `Hello Next4K, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello Next4K, I would like to start a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Next4K, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello Next4K, I would like to hear how your reseller program works.',
  resellerDemo: 'Hello Next4K, can you show me the reseller panel before I buy credits?',
  footer: 'Hello Next4K, I have a question for your team.',
};
