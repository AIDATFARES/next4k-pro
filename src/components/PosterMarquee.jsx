import Image from 'next/image';
import Link from 'next/link';

const poster = (n) => `/images/posters/nxp-${String(n).padStart(2, '0')}.webp`;
const rowA = Array.from({ length: 20 }, (_, i) => poster(i * 2 + 1));
const rowB = Array.from({ length: 20 }, (_, i) => poster(i * 2 + 2));

function Row({ items, reverse }) {
  return (
    <div className={`marquee__row${reverse ? ' marquee__row--reverse' : ''}`}>
      <ul className="marquee__track">
        {[...items, ...items].map((src, i) => (
          <li key={`${src}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={src} alt={i >= items.length ? '' : 'Poster from the Next4K movie and series library'} width={120} height={180} loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Night panel with two rows of small posters drifting in opposite directions. Pauses on hover; still under reduced motion. */
export default function PosterMarquee() {
  return (
    <div className="marquee night" role="region" aria-label="Movies and series in the on-demand library">
      <div className="marquee__head">
        <p className="marquee__title"><span className="marquee__badge">VOD</span> 200,000+ movies & series on demand</p>
        <Link href="/channels/" className="marquee__link">How the library is organised →</Link>
      </div>
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
