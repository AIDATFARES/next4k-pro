/**
 * Next4K help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'First steps',
    seoTitle: 'Next4K | IPTV Setup Help: Order, Login & First Channel',
    metaDescription: 'Next4K first steps: order your IPTV subscription on WhatsApp, receive an Xtream, M3U or MAG login, pick a player and open 50,000+ channels in 4K. Free trial.',
    intro: 'Everything for day one: ordering, the login you receive, the player app and the first channel on screen.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How to place an order',
        body: [
          'Choose the plan length and screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your pick already typed out, so you only press send.',
          'A Next4K team member answers in that chat, confirms the total and the payment step, then switches your line on. Nothing is charged through this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login?',
        body: [
          'An **Xtream Codes** login has three fields: server address, username and password. Most current players prefer it, because it loads channel groups, the programme guide and the VOD library together.',
          'An **M3U link** is one web address holding the whole playlist. It suits VLC, older apps and some Smart TV players. A **MAG portal** is an address you type into the settings of a MAG box, which is recognised by its MAC address.',
          'Tell us your device and we send the login that fits it. Each [device guide](/installation/) shows where to type it.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Next4K streams inside third-party player apps. The right one depends on your hardware, so the team names a player that currently runs well on your model.',
          'Once it is installed, follow the [guide for your device](/installation/). You can install the player on as many devices as you want; your plan sets how many play at the same moment.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as sent. Usernames and passwords are case-sensitive, and a stray space at the end causes an error. The first sync loads the channel list and the guide, which can take a minute or two.',
          'Afterwards, mark the channels you watch most as favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Asking for the free trial',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'Trial access arrives in that chat. You pay nothing, and you pick a plan only if you like what you see. The [plan guide](/blog/pick-an-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Fixing problems',
    seoTitle: 'Next4K | IPTV Troubleshooting: Freezing, Login & EPG Fixes',
    metaDescription: 'Next4K troubleshooting: fixes for IPTV freezing, a refused login, an empty TV guide, one channel that will not open and apps that close. 24/7 help.',
    intro: 'Quick fixes for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause downloads, console updates and other streams in the house while you test.',
          'Check you are inside your plan’s screen limit: a phone or a second TV still playing in another room counts as well. The [freezing guide](/blog/fix-iptv-freezing/) walks through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand rather than pasting them. Look out for capital letters, zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of the screen to the [team](/contact/). We check the line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed listing what is on now and next. It often arrives a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. On an M3U link, ask us whether switching [login type](/support/getting-started/#login-types) would help, and check that the device clock and time zone are right.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not play',
        body: [
          'Open two or three other channels. If they play, the fault is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays at all, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player app keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Next4K | IPTV Billing: Renewals, Extra Screens & Refunds',
    metaDescription: 'Next4K billing help: how renewals, extra screens and the 5-day refund window work. IPTV plans from $35 for 1 to 3 screens, with no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and they explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
