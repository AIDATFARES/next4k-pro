import { site, facts } from '@/config/site';

/**
 * Legal pages: plain-English texts that describe how this website really works
 * (no customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message).
 */
export const legalReviewed = true;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Next4K”, “we”, “us”)` : 'Next4K (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Next4K | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'Next4K terms of service in plain English: how IPTV orders and activation work, the screen limit of each plan, household use, refunds, support and fair use.',
    description: 'The rules that apply when you browse this website or subscribe to a Next4K plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. Placing an order means you accept them.`] },
      { h: '2. What we provide', p: ['Next4K gives access to an internet television service. After your order is confirmed we send login details that you type into a compatible player app made by a third party. We do not build, sell or control those apps.', 'Channels and on-demand titles change over time. If one channel is important to you, check with [the team](/contact/) before you pay, or ask for a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['Orders are placed by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the available payment methods in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to stream at the same moment. You may install the player on more devices, but only that number can play together.', 'Your login is for your own household. Sharing it outside the home, reselling it or publishing it is not allowed, and lines used that way may be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Fair use', p: ['You agree not to use the service for unlawful purposes, not to disrupt it, not to record or redistribute streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also depends on things we cannot control, such as your internet line, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, Next4K is not liable for indirect or consequential losses linked to the use of the service. Nothing here limits your statutory consumer rights.'] },
      { h: '10. Changes', p: ['We may update these terms. The date at the top of the page shows the version currently in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : 'These terms are read in line with the consumer-protection law of the country where you live.'] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Next4K | Privacy Policy: What Data We Keep and Why',
    metaDescription: 'Next4K privacy policy: no user accounts and no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and how to use your rights.',
    description: 'What this website and the Next4K team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who handles your data', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or get in touch.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts on this website, and form entries are not stored. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a ready-made message. Nothing is sent until you press send in WhatsApp.', 'Our hosting provider may process standard technical data, such as IP address, browser type and requested pages, to deliver the site safely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site keeps one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you write to us on WhatsApp we see your number, profile name and messages, and we use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan, its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept only as long as needed to operate the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is shared only with providers needed to run the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may change this policy. The “last updated” date above identifies the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Next4K | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Next4K refund policy: report a technical fault within 5 days of buying your IPTV plan and, if support cannot fix it, ask for a refund. Steps and conditions.',
    description: 'When a Next4K subscription qualifies for a refund, and how to ask for one.',
    sections: [
      { h: '1. Before you order', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be solved in that time, you can ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, write to us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot fix. They are not normally granted when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), picking a player or [freezing](/blog/fix-iptv-freezing/), are solved quickly. Please give the team the chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Statutory rights', p: ['This policy does not affect any rights you have under consumer-protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Next4K | DMCA & Copyright Policy: Notices and Responses',
    metaDescription: 'Next4K DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Next4K, and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['Next4K respects the rights of content owners and expects its customers to do the same. Every copyright notice is reviewed, and valid notices are acted on, which can include removing or disabling access to the material concerned.'] },
      { h: '2. How to send a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'Identification of the copyrighted work you believe is infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright again and again.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
