import { buildMetadata, JsonLd, softwareApplicationSchema } from "@/lib/seo";
import Section from "@/components/Section";
import FAQ from "@/components/FAQ";
import PlanCards from "@/components/PlanCards";
import { planRows } from "@/lib/challenges";
import { PREMIUM } from "@/lib/site";

export const metadata = buildMetadata({
  title: "WakeLeap Pricing: Free Alarm Clock, Optional Premium",
  description: `WakeLeap is free, with snooze, all 26 sounds and no ads. Premium unlocks all 14 challenges and your own music: ${PREMIUM.yearly} a year with a ${PREMIUM.trialDays}-day free trial, or ${PREMIUM.monthly} a month.`,
  path: "/pricing",
  keywords: ["free alarm clock app", "alarm app without ads", "wakeleap premium", "wakeleap price"],
});

const faqs = [
  {
    q: "How does the free trial work?",
    a: `The yearly plan starts with ${PREMIUM.trialDays} days free. If you cancel before the trial ends, you are not charged. If you keep it, the store charges the yearly price and Premium continues. The monthly plan has no trial.`,
  },
  {
    q: "How do I cancel?",
    a: "On iPhone, open Settings, tap your name, then Subscriptions. On Android, open Google Play, tap your profile, then Payments & subscriptions. Premium stays active until the end of the period you paid for.",
  },
  {
    q: "Why is the price in my country different?",
    a: "We set lower prices in many countries. The App Store and Google Play always show your local price before you confirm.",
  },
  {
    q: "What happens if I stop paying?",
    a: "The app keeps working with everything in the free plan: 5 challenges, all 26 sounds, snooze, streaks and widgets.",
  },
  {
    q: "I got a new phone. How do I get Premium back?",
    a: "Install WakeLeap with the same Apple ID or Google account, open the Premium screen and tap Restore purchases. Alarms are stored on each phone, so you set those up again. A subscription bought on iPhone does not carry over to Android, or the other way round.",
  },
  {
    q: "Are there ads in the free version?",
    a: "No. WakeLeap has no ads.",
  },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <>Yes</>;
  if (value === false) return <span className="text-muted">No</span>;
  return <>{value}</>;
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[softwareApplicationSchema()]} />
      <Section
        level={1}
        title="A free alarm clock, with Premium for tougher mornings"
        subtitle="Everything you need to stop snoozing is free. Premium adds nine more challenges and your own music."
      >
        <PlanCards location="pricing_hero" />
      </Section>

      <Section title="Compare the plans" className="bg-surface">
        <div>
          <table className="w-full max-w-4xl table-fixed text-left text-[0.9rem] leading-snug md:text-base">
            <thead>
              <tr className="border-b-2 border-border">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="w-[29%] px-2 py-3 md:px-4 font-semibold">Free</th>
                <th scope="col" className="w-[29%] px-2 py-3 md:px-4 font-semibold text-accent">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {planRows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="py-3.5 pr-2 font-medium">{r.label}</th>
                  <td className="px-2 py-3.5 md:px-4"><Cell value={r.free} /></td>
                  <td className="px-2 py-3.5 md:px-4 font-semibold"><Cell value={r.premium} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Billing questions">
        <div className="max-w-3xl">
          <FAQ items={faqs} />
        </div>
      </Section>
    </>
  );
}
