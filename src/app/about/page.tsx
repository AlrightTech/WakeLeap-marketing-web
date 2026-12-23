import { buildMetadata } from "@/lib/seo";
import { DEVELOPER, SUPPORT_EMAIL } from "@/lib/site";
import Section from "@/components/Section";
import StoreBadges from "@/components/StoreBadges";
import Sunny from "@/components/Sunny";

export const metadata = buildMetadata({
  title: "About WakeLeap | Dialed Labs Inc.",
  description: "Who makes WakeLeap, why the alarm asks you to finish a challenge, and how to reach the team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Section level={1} title="We make an alarm for people who sleep through alarms">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Most alarms stop with one tap. When you&apos;re half asleep, that tap happens before you&apos;ve decided
            anything, and the next thing you know it&apos;s an hour later.
          </p>
          <p>
            WakeLeap puts something small between you and the off switch: a sum, a walk to the kitchen, a verse to read.
            By the time it&apos;s done, you&apos;re awake.
          </p>
          <p>
            We keep the rest simple. There is no account to create and there are no ads. Your alarms and photos stay on
            your phone. The free version is a complete alarm clock, and Premium pays for the work.
          </p>
          <p>
            WakeLeap is made by {DEVELOPER} It was called Wayk on Google Play until late 2026.
          </p>
          <p>
            Questions, bugs or ideas? Write to{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-accent hover:underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
          <StoreBadges size="md" className="pt-3" location="about" />
        </div>
        <Sunny className="mx-auto hidden h-56 w-56 animate-sunny-float lg:block" />
      </div>
    </Section>
  );
}
