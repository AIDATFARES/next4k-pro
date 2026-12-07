import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Next4K | Order Your IPTV Subscription in a Few Taps';
const description =
  'Next4K order form for the best IPTV subscription: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 4K, EPG and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order Next4K in a few taps"
        lead="Pick the plan, the screens and the device, and Next4K turns your choices into a WhatsApp message that only needs sending. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? Open [all prices](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
