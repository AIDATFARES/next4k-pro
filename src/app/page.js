import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Next4K | Try IPTV Free, Then Subscribe: 50,000+ Channels';
const description =
  'Next4K: the best IPTV subscription and #1 IPTV service for the USA, Canada & Europe, with 50,000+ channels, 200,000+ VOD in 4K, a free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: centred copy, framed player screenshot underneath */}
      <section className="nx-hero" aria-labelledby="hero-title">
        <div className="container nx-hero__inner">
          <div className="nx-hero__copy hero-enter">
            <p className="nx-hero__pill">
              <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The Next4K IPTV service'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Next4K</span> IPTV: 4K live TV and 200,000+ titles, free trial included
            </h1>
            <p className="lead">
              Next4K (also searched as Next 4K IPTV) is built for homes in the USA, Canada and Europe. One login opens <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series, on a server network that holds 99.9% uptime. Start with a free trial, then pick a plan. It plays on the <Link href="/devices/">TV, stick, phone or computer you already own</Link>.
            </p>
            <div className="btn-row btn-row--center">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Start a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="nx-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>

          <div className="nx-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/n4k-hero-hockey.webp"
                alt="Next4K player with a Canadian sports channel list beside a live hockey game and the day’s programme timeline"
                width={1920}
                height={968}
                sizes="(max-width: 1100px) 100vw, 1040px"
                priority
                unoptimized
              />
            </div>
            <span className="nx-hero__float nx-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="nx-hero__float nx-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Plans straight after the hero */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Next4K plans" title="How much does a Next4K subscription cost?" id="plans-title" center>
            Every plan unlocks the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [24/7 help](/support/). Pick 3, 6 or 12 months; the longer the plan, the lower the monthly price.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts */}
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

      {/* Free trial: how it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Free trial first" title="Try Next4K free before you pay" id="how-title" center>
            No engineer visit, no dish and no rented box. A [supported device](/devices/) and a home internet line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Look inside the Next4K player" id="gallery-title">
            Unedited captures from a player app signed in to the service: live games with the schedule, network and regional stations, premium drama, movies and complete series. It all comes with one [Next4K plan](/pricing/), and the [channels page](/channels/) shows how the line-up is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Line-up sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="What can you watch on Next4K?" id="cats-title">
            Sport, movies, news, kids and world TV each get their own corner, so tonight’s match or the next episode is a few clicks from the main menu.
          </SectionHead>
          <PosterMarquee />
          <CategoryExplorer />
        </div>
      </section>

      {/* IPTV vs cable */}
      <section className="section section--alt" aria-labelledby="cable-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Switching from cable?</span>
              <h2 id="cable-title">Next4K or cable: what changes at home?</h2>
              <p className="lead">
                Cable ties you to one box, one room and one contract. A Next4K login travels with you and plays on the screens you already own, and you choose a length that fits your budget instead of signing up for years.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>No installer visit, no dish and no equipment to send back</span></li>
                <li><Icon name="check" /> <span>One plan can serve the lounge, the bedroom and a phone at the same time, with two or three screens</span></li>
                <li><Icon name="check" /> <span>Not sure which length to take? The <Link href="/blog/pick-an-iptv-plan/">plan guide</Link> does the arithmetic for you</span></li>
              </ul>
            </Reveal>
            <Reveal className="build-intro__media">
              <div className="media-frame media-frame--soft">
                <Image
                  src="/images/sections/n4k-screens-at-home.webp"
                  alt="Illustration of one Next4K login playing on a TV, a laptop and a phone at the same time"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Which devices work with Next4K?" id="devices-title">
            Next4K plays on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Build an IPTV business with Next4K</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from a personal panel and set your own retail prices. One credit pays for one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to create, renew and watch client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Next4K team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before joining" id="faq-title">
              Quick answers for new viewers. The [full FAQ](/faq/) and the [help centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth guides, no jargon" id="blog-title">
            Long, hands-on reads from the Next4K team. Both are on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when your next match is"
        text="Choose a plan now, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Next4K plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
