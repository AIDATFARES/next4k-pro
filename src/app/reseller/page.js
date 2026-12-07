import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | IPTV Reseller Program: Credit Packs from $399';
const description =
  'Next4K reseller program: credit packs from $399, a personal client panel and your own retail prices. Resell 50,000+ channels and 200,000+ VOD in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Add a client in a few clicks, set the length and screens, then hand over the login.' },
  { icon: 'clock', title: 'Renew ahead of time', text: 'Extend active lines before they expire so no client is cut off mid-season.' },
  { icon: 'doc', title: 'Three login formats', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever your client’s device needs.' },
  { icon: 'coins', title: 'A visible balance', text: 'Check the credits left and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects test before they pay, the way Next4K does for its own viewers.' },
  { icon: 'chat', title: 'Team support', text: 'Write to the Next4K team on WhatsApp 24/7 about anything the panel cannot do.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Request a demo', text: 'Watch the panel at work and ask your questions before spending a cent.' },
  { title: 'Pick a credit pack', text: 'Choose a pack below and send the request on WhatsApp.' },
  { title: 'Receive panel access', text: 'We confirm payment and send you the reseller login.' },
  { title: 'Open the first line', text: 'Create a client line, share the login and send your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Resell Next4K IPTV to your own clients"
        lead="Next4K resellers receive a personal panel and a credit balance. You open client lines, renew them and name your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct viewers, under your own name."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packages <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From credits to client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so you know your cost before each sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits needed per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Pick your opening balance" id="packs-title">
            Bigger packs cut the price of each credit. Every pack is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="All reseller credit packs" style={{ marginTop: 32 }}>
            <table className="compare-table">
              <caption>Every credit pack</caption>
              <thead>
                <tr>
                  <th scope="col">Pack</th>
                  <th scope="col">Price</th>
                  <th scope="col">Per credit</th>
                  <th scope="col">Order</th>
                </tr>
              </thead>
              <tbody>
                {packs.map((p) => (
                  <tr key={p.credits}>
                    <th scope="row">{p.credits} credits</th>
                    <td>{formatMoney(p.price)}</td>
                    <td>{formatMoney(Math.round((p.price / p.credits) * 100) / 100)}</td>
                    <td>
                      <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                        Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Type the number of single-screen clients you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can read the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> at no cost. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Reseller FAQ" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Begin reselling Next4K"
        text="Request a demo or order your first credit pack on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Message the reseller team"
      />
    </>
  );
}
