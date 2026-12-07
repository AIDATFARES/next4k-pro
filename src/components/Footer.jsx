import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Want to test Next4K before paying?</p>
            <p>Message us your device and the channels you care about, and we send trial access. A real person answers on WhatsApp at any hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Next4K</Link> (also typed Next 4K IPTV) is a subscription service with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD titles in 4K. <Link href="/pricing/">Plans start at $35</Link> for 3 months, and the <Link href="/support/">help team</Link> is on WhatsApp 24/7.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Next4K. All rights reserved.</p>
          <p>Device, app and channel names belong to their respective owners and appear here only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
