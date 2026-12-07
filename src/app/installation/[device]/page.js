import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Next4K on Firestick & Fire TV: get a player from the Amazon Appstore, enter your Xtream or M3U login and open 50,000+ IPTV channels in up to 4K. 24/7 help.',
  'android-tv': 'Next4K on Android TV & Google TV: install a player from Google Play, sign in once and stream live channels plus 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'Next4K on a Samsung Smart TV with no extra box: choose a Tizen player in Samsung Apps, link your playlist and watch IPTV in 4K with a TV guide.',
  'lg-tv': 'Next4K on an LG Smart TV: add a webOS player from the LG Content Store, connect your playlist and stream live sport, news and movies, with fixes inside.',
  'apple-tv': 'Next4K on Apple TV: download a tvOS player from the App Store, sign in with the Siri Remote and watch live IPTV channels and 4K movies in a few steps.',
  mag: 'Next4K on a MAG box: send the MAC address, type the portal URL, restart and the channel list loads with its TV guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'Next4K on iPhone & iPad: install an App Store player, sign in and carry live TV and full series along, then AirPlay it to your TV at home.',
  android: 'Next4K on Android phones & tablets: add a Google Play player, log in and watch live channels and movies anywhere, or cast to the TV with one tap.',
  windows: 'Next4K on a Windows PC: stream live IPTV and 4K movies through a Microsoft Store player or VLC with your M3U link. Clear steps and quick fixes.',
  mac: 'Next4K on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ VOD titles. Simple setup steps.',
};

const guideTitle = (name) => {
  const long = `Next4K | Install IPTV on ${name}: Step-by-Step Guide`;
  return long.length <= 60 ? long : `Next4K | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Next4K setup guide for ${g.device.seoName || g.device.name}: add a player, type your login and start watching, with 24/7 WhatsApp help and fixes.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guide me step by step
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up Next4K on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Troubleshooting on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Questions about {g.device.short}</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send the device model and a photo of the screen, or search the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy links</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Choose a [Next4K plan](/pricing/) or [ask for a free trial](/free-trial/). Your login arrives on WhatsApp once the line is switched on."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the Next4K team"
      />
    </>
  );
}
