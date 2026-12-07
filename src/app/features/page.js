import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | IPTV Features: 4K, VOD, EPG and 3 Screens';
const description =
  'Next4K features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD movies and series in 4K, an EPG guide, three login types and 1 to 3 screens.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels you can browse like a TV guide',
    text: 'Every channel sits in a group by genre and country, with its logo and the programme airing right now. Move between sport, news and entertainment with the remote, and pin favourites to the top of the list.',
    points: ['50,000+ live channels', 'Now and next for each channel in the guide', 'Favourites and history in most players'],
    image: '/images/player/n4k-local-stations.webp',
    alt: 'Next4K player with network stations listed by city, a morning programme playing and the guide timeline underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for the nights live TV can wait',
    text: 'Films and series have sections of their own, with artwork and ratings. Episodes are filed by season, and most players pick up from the minute you stopped.',
    points: ['Movies and complete series', 'Artwork, ratings and short summaries', 'Resume playback in most apps'],
    image: '/images/player/n4k-uhd-series-wall.webp',
    alt: 'Next4K 4K series section with rows of series posters showing year and rating',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on each device in the house. Your plan decides how many stream together, so a match, a drama and a cartoon can all run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A setup guide for every device'],
    image: '/images/sections/n4k-device-lineup.webp',
    alt: 'Illustration of a television, laptop, phone and streaming stick all running Next4K',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a Next4K IPTV subscription gives you"
        lead="Next4K puts live channels, a VOD library, a TV guide and three login options in one subscription. Here is what each part means in daily use, so you know what you get before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features in every Next4K plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in with one subscription" id="login-title">
            We send the login type that suits your device. The [login types answer](/support/getting-started/#login-types) explains each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the guide and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
