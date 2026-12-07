export const faqCategories = [
  {
    id: 'basics',
    title: 'About Next4K',
    items: [
      { q: 'What is Next4K?', a: 'Next4K is an IPTV subscription: live television and a video-on-demand library that reach your screen over home internet, with no cable line and no satellite dish. You install a player app on a TV, stick, phone or computer, type one login and the whole line-up appears. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is the name written Next4K, Next 4K or Next 4K IPTV?', a: 'People type all three, and they all lead to the same service. We write it Next4K, as one word, but a search for Next 4K IPTV, Next4K IPTV or Next4K TV brings you to this site as well.' },
      { q: 'What does a subscription include?', a: 'Every plan carries 50,000+ live channels and 200,000+ VOD movies and series, arranged by country and genre, in 4K and Full HD, with an EPG programme guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a dish, an aerial or a rented box?', a: 'No. Next4K only needs your broadband. You need a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Where can I use Next4K?', a: 'The service is set up for homes in the USA, Canada and Europe, and the line-up gathers channels from all over the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'trial',
    title: 'Free trial',
    items: [
      { q: 'Can I try Next4K for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access. You judge the picture on your own TV and line before paying anything.' },
      { q: 'What happens when the trial ends?', a: 'Nothing is charged, because this website never holds card details. If you liked it, pick a [plan](/pricing/) and the team activates it in the same chat.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can choose 3, 6 or 12 months, each for 1, 2 or 3 screens at once. The [pricing page](/pricing/) shows every total next to its monthly cost.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a time. Install the player on as many devices as you like; the plan only limits how many of them stream together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens cost 10% less than two one-screen plans of the same length, so it suits a shared home.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Contact the team](/contact/) with your current plan and they explain how to add a screen or renew.' },
      { q: 'Does my plan renew by itself?', a: 'No. Nothing is charged automatically. You choose when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices work with Next4K?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app should I choose?', a: 'It depends on your hardware. When you order, the team names a player that runs well on your model today, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app expects.' },
      { q: 'Can I watch away from home?', a: 'Yes. The login works on any internet connection, as long as you stay within the screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How will I get my login?', a: 'When your order is confirmed the team sends an Xtream Codes login, an M3U link or a MAG portal address in the WhatsApp chat. The [login types answer](/support/getting-started/#login-types) explains the difference.' },
      { q: 'Is the installation hard?', a: 'No. You install a player, type the details and wait for the first sync. Each [setup guide](/installation/) takes a few minutes, and the team can go through it with you live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is part of every plan and shows what is on now and next in apps that support it. If it stays empty, the [guide fix](/support/troubleshooting/#empty-guide) usually solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the pricing page or the [order form](/order/). The team confirms the payment options and switches your line on in the chat. This website never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan for about 10 Mbps per screen in Full HD and 25 Mbps or more per screen in 4K. A cable to the router beats Wi-Fi. The [freezing guide](/blog/fix-iptv-freezing/) goes through every check.' },
      { q: 'One channel will not open. What now?', a: 'Try two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more fixes.' },
      { q: 'When can I reach support?', a: 'Any hour. Real people answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[1].items[0],
  faqCategories[2].items[2],
  faqCategories[3].items[0],
  faqCategories[4].items[0],
  faqCategories[6].items[1],
];

export const pricingFaq = [
  faqCategories[2].items[0],
  faqCategories[2].items[1],
  faqCategories[2].items[2],
  faqCategories[2].items[4],
  faqCategories[5].items[0],
  faqCategories[5].items[1],
];

export const trialFaq = [
  { q: 'Is the Next4K trial really free?', a: 'Yes. Testing costs nothing and no card details are asked for. The team sends test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Live channels, the programme guide and the picture on your own device and line. Write down the channels you care about in the form, and read the [plan guide](/blog/pick-an-iptv-plan/) for other things worth testing.' },
  { q: 'What if I like it?', a: 'Choose a [plan](/pricing/) and the team activates it in the same chat. If not, you owe nothing.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits; a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. Charge what suits your market. The [profit calculator](/reseller/#calculator) gives a rough idea of your margin.' },
  { q: 'How do I get into the panel?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. Next4K supports you, the reseller, on WhatsApp 24/7, and your clients can use the free public [setup guides](/installation/).' },
];
