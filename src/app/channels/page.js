import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | 50,000+ IPTV Channels, 200,000+ VOD in 4K';
const description =
  'Next4K channel list of the best IPTV subscription: 50,000+ channels and 200,000+ VOD movies and series in 4K & Full HD, covering sport, news, kids and world TV.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="Next4K channels: 50,000+ live and 200,000+ VOD"
        lead="Next4K sorts its line-up by genre and by country, so live sport, news, kids’ TV and world packages are never far away. Everything is included in every [plan](/pricing/), in 4K or Full HD, with the TV guide on top."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up as the player really shows it" id="gallery-title">
            Each capture comes from a player app signed in to the service: live games beside the guide, network and regional stations, premium drama and the VOD library. Filter by type and open any tile at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery filters />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is laid out" title="Five areas under one Next4K login" id="groups-title">
            Channel names and packages change over time, so instead of a list that would go stale, this page shows how the line-up is arranged. Looking for one channel? [Ask us](/contact/) or check it in a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/sections/n4k-matchday.webp" alt="Illustration of a football pitch with a ball on the centre spot and the words live sport in 4K" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What you get on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles play in 4K and the rest in Full HD. Your line and device set the ceiling, as the <Link href="/blog/fix-iptv-freezing/">freezing guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A programme guide.</strong> Now and next for each channel in players that support EPG. If it stays blank, use the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is planned for busy evenings and big events. If a single channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check that your must-watch channel is in"
        text="Ask us before you buy, or see it yourself in a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See Next4K plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
