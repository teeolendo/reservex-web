import type { Metadata } from 'next';
import { Footer, Nav } from '@/components/ui';
import { LABS_PATH } from '@/lib/site';
import { Features } from '@/components/trader/Features';
import { Fees } from '@/components/trader/Fees';
import { Hero } from '@/components/trader/Hero';
import { HowItWorks } from '@/components/trader/HowItWorks';
import { Products } from '@/components/trader/Products';
import { Safety } from '@/components/trader/Safety';
import { TrustStrip } from '@/components/trader/TrustStrip';
import { Waitlist } from '@/components/trader/Waitlist';
import { Why } from '@/components/trader/Why';

const title = "ReserveX Trader — The front door to Kenya's capital markets";
const description =
  'Money market funds, unit trusts, ETFs, REITs, bonds and live NSE stocks. One app. Funded with the card in your wallet, from wherever you are in the world.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: 'ReserveX Trader', locale: 'en_GB', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

export default function Page() {
  return (
    <div className="w-full overflow-hidden bg-white font-sans text-ink">
      <Nav
        wordmark={
          <>
            ReserveX <span className="font-medium text-brand">Trader</span>
          </>
        }
        links={[
          { href: '#products', label: 'Products' },
          { href: '#how', label: 'How it works' },
          { href: '#safety', label: 'Safety' },
          { href: '#fees', label: 'Fees' },
          { href: LABS_PATH, label: 'ReserveX Labs' },
        ]}
        cta={{ href: '#waitlist', label: 'Join the waitlist' }}
      />
      <main>
        <Hero />
        <TrustStrip />
        <Why />
        <Products />
        <Features />
        <HowItWorks />
        <Safety />
        <Fees />
        <Waitlist />
      </main>
      <Footer
        name="ReserveX Trader"
        blurb="A product of ReserveX Labs Limited. 5th Floor, Crescent Business Centre, Off Parklands Road, Parklands, Nairobi."
        columns={[
          {
            title: 'Product',
            links: [
              { href: '#products', label: 'What you can own' },
              { href: '#how', label: 'How it works' },
              { href: '#fees', label: 'Fees' },
            ],
          },
          {
            title: 'Company',
            links: [
              { href: LABS_PATH, label: 'ReserveX Labs' },
              { href: '#safety', label: 'Safety' },
              { href: '#waitlist', label: 'Contact' },
            ],
          },
        ]}
        disclosure="ReserveX Labs Limited is licensed by the Capital Markets Authority of Kenya as an Intermediary Service Platform Provider. ReserveX does not hold client funds and does not issue investment products; products are offered by their respective licensed managers and intermediaries. The value of investments can go down as well as up, and past performance is not a guide to future returns. Nothing on this site is an offer or solicitation to buy any investment product. Product availability, fees and features are subject to change before launch. © 2026 ReserveX Labs Limited."
      />
    </div>
  );
}
