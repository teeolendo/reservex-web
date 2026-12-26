import type { Metadata } from 'next';
import { Footer, Nav } from '@/components/ui';
import { TRADER_PATH } from '@/lib/site';
import { Assets } from '@/components/labs/Assets';
import { BeforeAfter } from '@/components/labs/BeforeAfter';
import { BeyondSpeed } from '@/components/labs/BeyondSpeed';
import { Contact } from '@/components/labs/Contact';
import { Hero } from '@/components/labs/Hero';
import { Programme } from '@/components/labs/Programme';
import { Services } from '@/components/labs/Services';
import { Statement } from '@/components/labs/Statement';
import { Team } from '@/components/labs/Team';
import { WhyNow } from '@/components/labs/WhyNow';
import { WhyTokenise } from '@/components/labs/WhyTokenise';

const title = 'ReserveX — Tokenising African capital markets';
const description =
  'The full-service tokenisation partner for Africa’s fund managers and issuers. Advisory, structuring, licensing, engineering, distribution and liquidity, delivered by one team, from blueprint to launch.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/labs/' },
  openGraph: { type: 'website', url: '/labs/',siteName: 'ReserveX', locale: 'en_GB', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return (
    <div className="w-full overflow-hidden bg-white font-sans text-ink">
      <Nav
        wordmark="ReserveX"
        gap={30}
        links={[
          { href: '#why', label: 'Why tokenise' },
          { href: '#services', label: 'What we do' },
          { href: '#programme', label: 'How we deliver' },
          { href: '#assets', label: 'Assets' },
          { href: '#team', label: 'Team' },
          { href: TRADER_PATH, label: 'ReserveX Trader' },
        ]}
        cta={{ href: '#contact', label: 'Start a conversation' }}
      />
      <main>
        <Hero />
        <Statement />
        <WhyTokenise />
        <BeforeAfter />
        <Services />
        <Programme />
        <BeyondSpeed />
        <Assets />
        <WhyNow />
        <Team />
        <Contact />
      </main>
      <Footer
        name="ReserveX"
        blurb="Tokenising African capital markets. ReserveX Labs Limited, 5th Floor, Crescent Business Centre, Off Parklands Road, Parklands, Nairobi."
        columns={[
          {
            title: 'Tokenisation',
            links: [
              { href: '#services', label: 'What we do' },
              { href: '#programme', label: 'How we deliver' },
              { href: '#assets', label: 'Assets' },
            ],
          },
          {
            title: 'Company',
            links: [
              { href: TRADER_PATH, label: 'ReserveX Trader' },
              { href: '#team', label: 'Team' },
              { href: '#contact', label: 'Contact' },
            ],
          },
        ]}
        disclosure="ReserveX Labs Limited is licensed by the Capital Markets Authority of Kenya as an Intermediary Service Platform Provider, for its ReserveX Trader platform only. It is not licensed as a Token Issuance Platform Provider or virtual asset service provider in Kenya or any other market. Its Token Issuance Platform application with the Capital Markets Authority is under review, and token issuance services will be provided only once the applicable licence is granted in each market. Figures marked as industry estimates are illustrative and not a forecast. Nothing on this page is an offer or solicitation to buy any security or virtual asset. © 2026 ReserveX Labs Limited."
      />
    </div>
  );
}
