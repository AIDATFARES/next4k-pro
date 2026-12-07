/** Marketing blocks. Every claim in this file must stay true for Next4K. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-screens.mjs)

const LOGIN = '/support/getting-started/#login-types';

/**
 * Line-up sections (homepage + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & TV networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Soccer from every league', text: 'Domestic leagues, club cups and international weeks, with replay channels for the matches you were not home for.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American sports packages', text: 'NFL, NBA, MLB and NHL networks, plus one channel per game on busy nights, named by team and start time.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, paddock interviews, boxing and MMA cards, filed in their own groups until the event airs.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies by genre and year', text: 'New releases and older favourites among 200,000+ VOD titles, each with artwork, a rating and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series by season', text: 'Episodes sit under their season, so you can start at the pilot or go back to the episode you left off.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K titles', text: 'Ultra HD material is grouped apart, with Full HD copies nearby for slower connections or older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News, all day long', text: 'National and international bulletins on a loop, from the early morning show to live coverage of breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big networks with their local affiliates grouped by city, each showing what is on now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and reality', text: 'Nature, travel, food, music and reality channels for the evenings when there is no match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids channels', text: 'Children’s channels have their own groups, and most player apps let you hide them or lock them behind a code.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for a family evening', text: 'Animated features and all-ages movies in the on-demand library, ready for a wet Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Packages from other countries', text: 'Channels from Europe, Latin America, Africa, the Middle East and Asia, so a bilingual home can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Start with a free trial', text: 'Ask for a [free trial](/free-trial/) on WhatsApp and check the picture on your own TV. Ready to buy? Pick 3, 6 or 12 months on the [pricing page](/pricing/).', href: '/free-trial/', cta: 'Request a trial' },
  { n: 2, title: 'Confirm the order in chat', text: `Your plan opens as a ready-made WhatsApp message. When payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) comes back in the same conversation.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Open the [setup guide for your device](/installation/), type the login and the channel list loads. If a screen looks different, someone is online to help.', href: '/installation/', cta: 'Read the setup guides' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner (D:/iptv img/tv, plus four from
 * D:/iptv img/player): app title bar cropped, upscaled to 1920px wide.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('n4k-college-football'), title: 'College football on a sports network', text: 'A live game at the line of scrimmage, with the group list beside it showing other matchups and kick-off times.' },
  { id: 'uhd-series', cat: 'vod', tag: '4K series', image: S('n4k-uhd-series-wall'), title: 'A wall of series in Ultra HD', text: 'Series posters laid out in rows, each tile carrying its year and rating, next to a long list of series groups.' },
  { id: 'motorsport', cat: 'sport', tag: 'Motorsport', image: S('n4k-motorsport'), title: 'Motorsport channels in several languages', text: 'A racing group with feeds in different languages, here showing a paddock interview before the start.' },
  { id: 'local-stations', cat: 'live', tag: 'TV networks', image: S('n4k-local-stations'), title: 'Network stations listed by city', text: 'Local affiliates of a national network, a morning show playing and the guide timeline under the picture.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('n4k-anime-posters'), title: 'The anime section in poster view', text: 'Long-running series and fresh seasons in one grid, every title dated and rated.' },
  { id: 'soccer-night', cat: 'sport', tag: 'Soccer', image: S('n4k-soccer-night'), title: 'Club cup replays at night', text: 'A replay channel for European club soccer, with the clock and score in the corner of the picture.' },
  { id: 'animated-film', cat: 'vod', tag: 'Family movie', image: S('n4k-animated-film'), title: 'An animated musical in the player', text: 'A cartoon feature playing from the movie library, with the film categories listed on the left.' },
  { id: 'prime-drama', cat: 'live', tag: 'Premium TV', image: S('n4k-prime-drama'), title: 'Premium entertainment channels', text: 'A period drama in the preview window and its sister channels stacked in the list.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('n4k-baseball-feeds'), title: 'One channel for every ball game', text: 'A baseball package where each game has its own channel, named by team and first pitch.' },
  { id: 'family-shows', cat: 'vod', tag: 'Family series', image: S('n4k-family-shows'), title: 'Family shows, newest first', text: 'A series category sorted by date added, mixing live-action and animated artwork.' },
  { id: 'news-groups', cat: 'live', tag: 'World news', image: S('n4k-news-groups'), title: 'News channels from abroad', text: 'Round-the-clock news with the current programme written under each channel name.' },
  { id: 'film-night', cat: 'vod', tag: 'Movies', image: S('n4k-film-night'), title: 'A feature film from the library', text: 'A recent drama playing on demand, with transport controls along the bottom and the title on top.' },
  { id: 'regional-feature', cat: 'live', tag: 'Regional TV', image: S('n4k-regional-feature'), title: 'A weekend feature on a regional station', text: 'A Saturday programme from a country store, with the next shows lined up in the guide.' },
  { id: 'soccer-day', cat: 'sport', tag: 'Soccer', image: S('n4k-soccer-day'), title: 'Full-match soccer replays', text: 'A second club-soccer replay channel, an afternoon game in progress and the score across the top.' },
  { id: 'action-film', cat: 'vod', tag: 'Movies', image: S('n4k-action-film'), title: 'Action releases on demand', text: 'A new action title opened from the movie categories and playing in the large preview.' },
  { id: 'us-news', cat: 'live', tag: 'News', image: S('n4k-us-news'), title: 'US news networks in one group', text: 'News stations listed one by one, with the guide timeline below the live picture.' },
  { id: 'sports-desk', cat: 'sport', tag: 'Sports TV', image: S('n4k-sports-desk'), title: 'A studio show on a numbered sports channel', text: 'A premium sports package listed channel by channel, with a panel discussion on air.' },
  { id: 'evening-series', cat: 'live', tag: 'Entertainment', image: S('n4k-evening-series'), title: 'Prime-time drama on network TV', text: 'An entertainment network airing an evening series, with its sister stations beside the picture.' },
  { id: 'basketball', cat: 'sport', tag: 'Basketball', image: S('n4k-nba-package'), title: 'An NBA package, one channel per game', text: 'A US basketball group with a channel for each game, and the live window showing the end screen after a summer-league matchup.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'stream quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the source allows', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What reaches your screen also depends on the device and on [your connection](/blog/fix-iptv-freezing/).' },
  { icon: 'epg', title: 'A programme guide', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads into players that support it, so you can see what is on now and next without flicking through channels.' },
  { icon: 'devices', title: 'No new hardware', text: 'Put a player on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login formats', text: `Xtream Codes, an M3U link or a MAG portal. The [login types answer](${LOGIN}) tells you which one each app prefers.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) stays readable.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You decide how many devices stream at once. Install the player anywhere you like; the [screens in your plan](/pricing/) set how many play together.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Message the [support team](/support/) whenever you like. A person reads your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and internet line before you spend a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it first', text: 'A [free trial](/free-trial/) puts Next4K on your own screen before you pay.' },
  { icon: 'plans', title: 'One total per plan', text: '[Each card](/pricing/) shows the full price, the length and the screens. No contract, no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
