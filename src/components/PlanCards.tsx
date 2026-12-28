import StoreBadges from "@/components/StoreBadges";
import { PREMIUM } from "@/lib/site";

const free = [
  "5 wake-up challenges: math, shake, daily verse, type the phrase and photo",
  "Several challenges on one alarm",
  "All 26 alarm sounds, including the azan and Hayya 'ala as-salah",
  "Snooze: off, or with your own limits",
  "Streaks, weekly goal and widgets",
];

const premium = [
  "All 14 wake-up challenges",
  "Object hunt, make your bed, exercise, walk, memory and more",
  "Your own music or audio as the alarm sound",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3 text-[0.95rem] text-foreground">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m4.5 10.5 3.5 3.5 7.5-8" />
          </svg>
          {i}
        </li>
      ))}
    </ul>
  );
}

/** Free next to Premium, with the price and what renews. */
export default function PlanCards({ location }: { location: string }) {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-border bg-surface p-7 md:p-9">
          <h3 className="text-xl font-bold">Free</h3>
          <p className="mt-3 text-4xl font-bold tracking-tight">$0</p>
          <p className="mt-2 text-sm text-muted">No ads and no account.</p>
          <List items={free} />
        </div>
        <div className="rounded-3xl border-2 border-accent-2 bg-[#ffebdd] p-7 md:p-9">
          <h3 className="text-xl font-bold">WakeLeap Premium</h3>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-4xl font-bold tracking-tight">
              {PREMIUM.yearly}
              <span className="text-lg font-semibold text-muted"> / year</span>
            </p>
            <p className="text-sm font-semibold text-accent">
              {PREMIUM.trialDays} days free, save {PREMIUM.yearlySaving}
            </p>
          </div>
          <p className="mt-2 text-sm text-muted">
            That is {PREMIUM.yearlyPerMonth} a month. Or pay {PREMIUM.monthly} monthly, without a trial.
          </p>
          <List items={premium} />
          <StoreBadges size="md" className="mt-7" location={location} />
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
        US prices. The App Store and Google Play show the price for your country before you buy. Subscriptions renew
        automatically until you cancel in your store account. Cancel before the trial ends and you won&apos;t be charged.
      </p>
    </div>
  );
}
