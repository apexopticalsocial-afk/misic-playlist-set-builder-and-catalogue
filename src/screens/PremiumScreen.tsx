import { useState } from 'react';
import { AudioLines, Ban, Check, ChevronDown, DownloadCloud, Info } from 'lucide-react';
import { useSoundWave } from '../context/SoundWaveContext';
import type { PlanId } from '../types/music';

const PLANS: {
  id: PlanId;
  name: string;
  monthlyPrice: number;
  features: string[];
  ctaLabel: string;
}[] = [
  {
    id: 'individual',
    name: 'Individual',
    monthlyPrice: 10.99,
    features: [
      'Ad-free music',
      'Offline downloads (14.2 GB used)',
      'Lossless audio',
      '1 account',
    ],
    ctaLabel: 'Choose Individual',
  },
  {
    id: 'duo',
    name: 'Duo',
    monthlyPrice: 14.99,
    features: [
      '2 Premium accounts',
      'Duo Mix playlist',
      'Offline downloads',
      'Lossless audio',
    ],
    ctaLabel: 'Choose Duo',
  },
  {
    id: 'family',
    name: 'Family',
    monthlyPrice: 16.99,
    features: [
      'Up to 6 accounts',
      'Family Mix',
      'Explicit content filter [Parental control]',
      'Offline downloads',
    ],
    ctaLabel: 'Choose Family',
  },
];

export function PremiumScreen() {
  const {
    activePlan,
    setActivePlan,
    billingInterval,
    setBillingInterval,
    totalOfflineGb,
    userEmail,
    setActiveSheet,
    showToast,
  } = useSoundWave();

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const activePlanObj = PLANS.find((p) => p.id === activePlan) ?? PLANS[0];
  const displayPrice = (monthly: number) =>
    billingInterval === 'annual' ? (monthly * 0.8).toFixed(2) : monthly.toFixed(2);

  const faqs = [
    {
      q: 'Can I cancel my subscription at any time?',
      a: 'Yes, you can cancel your SoundWave Premium subscription at any time through your account settings. Your benefits will continue until the end of your current billing cycle.',
    },
    {
      q: 'How does offline downloading work?',
      a: `You can download your favorite albums, playlists, and podcasts directly to your device for offline listening. You currently have ${totalOfflineGb.toFixed(1)} GB of 64 GB used.`,
    },
    {
      q: 'Can I switch between plans later?',
      a: 'You can upgrade, downgrade, or switch between Individual, Duo, and Family plans whenever you like. Price adjustments will be prorated automatically.',
    },
  ];

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      {/* 1. Banner (non-dismissible) */}
      <section className="rounded-lg bg-inverse border border-primary/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="font-body text-[15px] leading-5 font-semibold text-on-inverse">
              Current Plan Active
            </h2>
            <p className="text-[12px] leading-4 text-ink-2 mt-1">
              You are currently on the SoundWave Premium {activePlanObj.name} ($
              {displayPrice(activePlanObj.monthlyPrice)}/month) plan. Switch to Duo or Family
              anytime.
            </p>
          </div>
        </div>
        <div className="flex justify-end shrink-0">
          <button
            type="button"
            onClick={() => setActiveSheet({ type: 'billing' })}
            className="px-3 py-1.5 rounded-full bg-primary-soft text-on-primary-soft border border-line text-[12px] font-medium hover:border-primary/50 transition-colors whitespace-nowrap"
          >
            View billing details
          </button>
        </div>
      </section>

      {/* 2. Hero */}
      <section className="flex flex-col gap-3 py-1">
        <h1 className="font-headline text-[28px] lg:text-[40px] leading-[34px] lg:leading-[46px] tracking-[-0.5px] lg:tracking-[-0.75px] font-bold text-ink text-balance">
          Unlock Unlimited Ad-Free Streaming
        </h1>
        <p className="text-[14px] lg:text-[16px] leading-5 lg:leading-6 text-ink-2 text-pretty max-w-2xl">
          Listen to Indie Pop, Lo-Fi Beats, and Synthwave in lossless audio with offline downloads.
        </p>
        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              document.getElementById('premium-plans')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
          >
            Compare Plans
          </button>
        </div>
      </section>

      {/* 3. Feature Highlights */}
      <section className="flex flex-col gap-3">
        <div>
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            Why Go Premium
          </h2>
          <p className="text-[12px] leading-4 text-ink-2 mt-1">
            Take your SoundWave experience to the next level
          </p>
        </div>
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-2.5 lg:gap-4">
          <div className="p-4 rounded-lg bg-surface border border-line flex items-start gap-3">
            <Ban className="w-[22px] h-[22px] text-primary shrink-0" />
            <div>
              <h3 className="font-body text-[15px] leading-5 font-semibold text-ink">
                Zero Ads Ever
              </h3>
              <p className="text-[12px] leading-4 text-ink-2 mt-1">
                Enjoy uninterrupted playback across all your favorite playlists and albums without
                commercial breaks.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-surface border border-line flex items-start gap-3">
            <AudioLines className="w-[22px] h-[22px] text-secondary shrink-0" />
            <div>
              <h3 className="font-body text-[15px] leading-5 font-semibold text-ink">
                Lossless Audio
              </h3>
              <p className="text-[12px] leading-4 text-ink-2 mt-1">
                Stream tracks in high-fidelity sound quality that brings out every detail in your
                music.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-surface border border-line flex items-start gap-3">
            <DownloadCloud className="w-[22px] h-[22px] text-success shrink-0" />
            <div>
              <h3 className="font-body text-[15px] leading-5 font-semibold text-ink">
                Unlimited Offline Mode
              </h3>
              <p className="text-[12px] leading-4 text-ink-2 mt-1">
                Download up to 64 GB of music to keep listening even when you have no cellular
                service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pricing Tiers */}
      <section id="premium-plans" className="flex flex-col gap-4">
        <div className="flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Billing interval"
            className="inline-flex p-1 rounded-full bg-surface-2 border border-line gap-1"
          >
            <button
              role="tab"
              aria-selected={billingInterval === 'monthly'}
              type="button"
              onClick={() => setBillingInterval('monthly')}
              className={`px-4 py-1.5 rounded-full font-label text-[12px] font-medium transition-colors whitespace-nowrap ${
                billingInterval === 'monthly'
                  ? 'bg-primary text-on-primary'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              Monthly
            </button>
            <button
              role="tab"
              aria-selected={billingInterval === 'annual'}
              type="button"
              onClick={() => setBillingInterval('annual')}
              className={`px-4 py-1.5 rounded-full font-label text-[12px] font-medium transition-colors whitespace-nowrap ${
                billingInterval === 'annual'
                  ? 'bg-primary text-on-primary'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-3 lg:gap-4 items-stretch">
          {PLANS.map((plan) => {
            const isCurrent = activePlan === plan.id;
            return (
              <article
                key={plan.id}
                className={`bg-surface border rounded-lg p-4 lg:p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isCurrent ? 'border-primary' : 'border-line'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline text-[18px] leading-6 font-semibold text-ink">
                      {plan.name}
                    </h3>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-full bg-primary-soft text-primary text-[11px] font-medium">
                        Active
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-headline text-[24px] leading-[30px] font-bold text-ink tabular-nums">
                        ${displayPrice(plan.monthlyPrice)}
                      </span>
                      <span className="text-[12px] text-ink-2">/mo</span>
                    </div>
                    <p className="text-[12px] text-ink-2">
                      {billingInterval === 'annual' ? 'billed annually' : 'billed monthly'}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-1.5 text-[12px] text-ink-2">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-success shrink-0" />
                        <span>
                          {feat.includes('14.2 GB')
                            ? `Offline downloads (${totalOfflineGb.toFixed(1)} GB used)`
                            : feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePlan(plan.id)}
                  className={`w-full py-2.5 px-4 rounded-full font-label text-[14px] font-semibold transition-all ${
                    isCurrent
                      ? 'bg-primary-soft text-on-primary-soft border border-line'
                      : 'bg-primary text-on-primary hover:opacity-90'
                  }`}
                >
                  {isCurrent ? 'Current Plan' : plan.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Accordion: FAQ */}
      <section id="premium-faq" className="flex flex-col gap-3">
        <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.q} className="rounded-lg bg-surface border border-line p-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-2 text-left"
                >
                  <span className="font-body text-[15px] leading-5 font-semibold text-ink">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-ink-2 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="text-[12px] leading-5 text-ink-2 mt-2.5">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section className="rounded-xl bg-surface border border-line p-6 flex flex-col gap-3 text-center">
        <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
          Ready to upgrade your sound?
        </h2>
        <p className="text-[12px] leading-4 text-ink-2">
          No credit card required to explore plans. Cancel anytime.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              document.getElementById('premium-plans')?.scrollIntoView({ behavior: 'smooth' });
              showToast('Choose a tier above to update your plan');
            }}
            className="w-full sm:w-auto py-3 px-6 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90"
          >
            Get Started Now
          </button>
          <button
            type="button"
            onClick={() => {
              setOpenFaqIdx(0);
              document.getElementById('premium-faq')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto py-2.5 px-5 rounded-full bg-surface-2 text-ink border border-line font-label text-[14px] font-semibold hover:border-primary/40"
          >
            View FAQ
          </button>
        </div>
        <p className="text-[12px] text-ink-2">{userEmail}</p>
      </section>

      {/* 7. Footer */}
      <footer className="border-t border-line pt-4 pb-2 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-[12px] font-medium text-ink">Company</h3>
            <button
              type="button"
              onClick={() => showToast('SoundWave Audio Inc. — Est. 2020')}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => showToast('Hiring audio engineers & designers')}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              Careers
            </button>
            <button
              type="button"
              onClick={() => showToast('Press kit available at soundwave.fm')}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              Press
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-[12px] font-medium text-ink">Support</h3>
            <button
              type="button"
              onClick={() => setOpenFaqIdx(0)}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              Help Center
            </button>
            <button
              type="button"
              onClick={() => showToast('Terms of Service v2026.1')}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => showToast('Privacy Policy: Zero ad tracking')}
              className="text-left text-[12px] text-ink-2 hover:text-ink"
            >
              Privacy
            </button>
          </div>
        </div>
        <p className="text-[12px] text-ink-2">2026 SoundWave Inc. All rights reserved.</p>
      </footer>
    </main>
  );
}
