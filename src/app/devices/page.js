import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'Next4K runs on Firestick, Samsung & LG Smart TVs, Android TV, Apple TV, MAG boxes, iPhone, Android, Windows and Mac, with Xtream, M3U or MAG login.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that run Next4K"
        lead="Next4K plays inside player apps, so almost any recent television, streaming stick, set-top box, phone, tablet or computer can run it. Find yours below, see where its player comes from and open the [setup guide](/installation/). One plan covers every device; the screen count decides how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not on the list? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read the{' '}
            <Link href="/support/getting-started/#login-types">answer on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to use?"
        text="Tell the [Next4K team](/contact/) what is plugged into your TV and we point you to the easiest option. The [login types answer](/support/getting-started/#login-types) compares the choices as well."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
