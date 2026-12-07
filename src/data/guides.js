import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * Steps stay app-neutral on purpose: the Next4K team tells every customer
 * which login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently behaves best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const FREEZE = '/blog/fix-iptv-freezing/';

const loginStep = {
  title: 'Enter your Next4K login',
  body: `Choose the [login type](${LOGIN}) that matches what we sent: Xtream Codes (server address, username, password) or an M3U link. Type every field with care. Logins are case-sensitive, and a space left after the password is the most common cause of “login failed”.`,
};

const firstLoadStep = {
  title: 'Wait for the first sync, then star your favourites',
  body: 'On the first sign-in the player pulls down the channel list and the programme guide, which can take a minute or two. Once it finishes, open a group, play a channel and mark the ones you watch most as favourites so they rise to the top.',
};

const sharedRequirements = [
  'An active Next4K plan or free trial, with the login details sent to you on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'Some free storage on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The player rejects my login',
    a: 'Type the details by hand instead of pasting. Check capital letters, zero against the letter O, and that the server address starts with “http://” and ends with its port. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels pause to buffer',
    a: `Restart the device and the router, plug in a cable if you can and pause big downloads on the same network. Also check you are within the screens of [your plan](/pricing/). The [freezing guide](${FREEZE}) covers each step.`,
  },
  {
    q: 'The programme guide is blank',
    a: 'Guide data can land a few minutes after the first login. If it stays empty, run “Refresh EPG” or “Update guide” in the player settings. The [guide fix](/support/troubleshooting/#empty-guide) and the [troubleshooting page](/support/troubleshooting/) say more.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      `A Fire TV Stick turns almost any TV with an HDMI port into a Next4K screen. You install one player from the Amazon Appstore, type your [login](${LOGIN}) once, and the channel list is there every time you switch on.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, move to Find and open Search. You can also hold the microphone button and say the name of the player the team suggested.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait until the button reads Open. Not sure which player to pick? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Open Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart from Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players directly from Google Play. After sign-in, Next4K behaves like a built-in channel app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the team recommended or the one named on the [first steps page](/support/getting-started/), then press Install and Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app stops at its logo', a: 'Open Settings → Apps, choose the player and clear its cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have their own store with several IPTV players. Some take your Next4K login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player the team named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login screen, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps that show a device code, visit the player’s website on a phone or computer, enter the code and add your Next4K M3U link or Xtream details there. Other apps let you sign in on the TV. You can also send the code to the [Next4K team](/contact/) to double-check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App catalogues vary by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy way round.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG televisions run webOS and the LG Content Store. Install a player there and Next4K plays on the set itself, with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) with an internet connection'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and launch the LG Content Store, which some models simply label Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, pick Install and open it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website with your Next4K playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Turn off TruMotion (motion smoothing) in the picture settings and use a network cable where possible. The [freezing guide](${FREEZE}) explains why a wired link is steadier.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Next4K runs inside an App Store player that you drive with the Siri Remote, one of the neatest living-room setups around. Every other device has its own page in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Find the player the team suggested, press Get and open it when the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      `MAG boxes do not use apps. They load Next4K from a portal that recognises the box by its MAC address. We attach the box to your plan and send a [portal address](${LOGIN}) to type into its settings.`,
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the label to Next4K [on WhatsApp](/contact/). We link it to your plan and reply with the portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Type the portal in', body: 'Call Portal 1 “Next4K”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or pull the plug for ten seconds. The Next4K channel list loads while the box starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows up at start-up', a: `Compare the MAC address you sent with the label one character at a time, check the portal URL for typos and restart. The [login types answer](${LOGIN}) explains how portals work.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Next4K goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel room abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player the team suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Go to Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the [freezing guide](${FREEZE}) has tips for keeping usage down.` },
    ],
  },
  android: {
    intro: `Google Play has many IPTV players for Android phones and tablets, so Next4K comes with you wherever there is a [stable connection](${FREEZE}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC with Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player the team suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Next4K in a native Mac App Store player or open the playlist in VLC, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, enter your Next4K login. In VLC, choose File → Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best for ${d.short}?`,
          a: 'Player apps change often, so the [Next4K team](/contact/) suggests one that runs well on your exact model right now. Ask on WhatsApp any time.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
