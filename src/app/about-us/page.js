import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | About Us: The IPTV Team Behind the Service';
const description =
  'Next4K is a 4K IPTV service for the USA, Canada & Europe: 50,000+ channels, 200,000+ VOD, a free trial, a 5-day refund window and 24/7 human WhatsApp support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Facts first', text: 'Prices, guides and [policies](/terms-of-service/) are all public, so you decide with the full picture in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Next4K runs on the [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide per device', text: 'Each [setup guide](/installation/) deals with one device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message lands with a team member who looks at your real setup. Reach us through the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Next4K"
        lead="Next4K (also written Next 4K IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own terms: no cable contract, no dish and no technical know-how needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/sections/n4k-regions.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from many regions" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What Next4K does</h2>
            <p>
              We stream live channels and a VOD library over your home internet, in up to 4K. You add a player to a <Link href="/devices/">device you already own</Link>, type the login we send, and the full line-up appears, sorted by genre and country.
            </p>
            <h2>Why it exists</h2>
            <p>
              Nobody watches on one screen any more. A match is on in the lounge, a drama on a tablet and the news on a phone, often at the same time. Next4K is made for that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Next4K at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four promises behind the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Serving the USA, Canada and Europe</h2>
            <p>
              Next4K is aimed at viewers in the USA, Canada and Europe, with national and local channels from those regions next to packages from the rest of the world. After something specific? Open the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>Room for resellers</h2>
            <p>
              Independent sellers can offer Next4K to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price as they wish.
            </p>
            <h2>Respect for rights holders</h2>
            <p>
              Next4K publishes a <Link href="/dmca/">copyright policy</Link> and acts on valid notices from content owners.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/sections/n4k-cinema-seats.webp" alt="Rows of red cinema seats facing a dark screen" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the Next4K team?" text="Message us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
