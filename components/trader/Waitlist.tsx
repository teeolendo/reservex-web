import { CONTACT_EMAIL } from '@/lib/site';

const WAITLIST_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('ReserveX Trader waitlist')}`;

export function Waitlist() {
  return (
    <section id="waitlist" className="px-8 pb-section">
      <div className="relative mx-auto box-border max-w-panel overflow-hidden rounded-panel bg-wash px-6 py-24 text-center md:px-12">
        <div
          aria-hidden="true"
          className="absolute left-[-60px] top-[-80px] h-[220px] w-[220px] rounded-pill bg-accent opacity-[0.35]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[-140px] right-[-80px] h-[280px] w-[280px] rounded-pill bg-[#D5EADF]"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-[760px] font-display text-[clamp(36px,4.4vw,60px)] font-normal leading-[1.06] tracking-[-0.02em]">
            Home is where your money grows.
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-[1.6] text-muted">
            ReserveX Trader launches in Q1 2027. Join the waitlist for early access and launch-day perks.
          </p>
          <a
            href={WAITLIST_MAILTO}
            className="btn-primary mt-10 box-border inline-flex h-[54px] items-center rounded-pill bg-brand px-7 font-sans text-[16px] font-medium text-white"
          >
            Join the waitlist
          </a>
        </div>
      </div>
    </section>
  );
}
