import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { features } from "@/lib/features";
import Section from "@/components/Section";
import ScreenshotsCarousel from "@/components/ScreenshotsCarousel";
import StoreBadges from "@/components/StoreBadges";

export const metadata = buildMetadata({
  title: "WakeLeap Features: Challenges, Sounds, Streaks and Widgets",
  description:
    "14 wake-up challenges, 26 alarm sounds with a free azan, on-device photo checks, daily Bible and Quran verses, streaks and widgets. See what is free and what is Premium.",
  path: "/features",
  keywords: ["alarm clock app features", "mission alarm", "snooze blocker", "loud alarm", "alarm app for heavy sleepers"],
});

const basics = [
  ["Repeat days", "Weekdays, weekends or any days you pick."],
  ["Labels", "Name each alarm, so you know why it rang."],
  ["Fade-in", "Start quiet and build up to your alarm volume."],
  ["Vibration", "Sound only, sound and vibration, or vibration only."],
  ["Stop sound button", "Choose per alarm whether it can be muted during the challenge."],
  ["Weekly goal", "Set a wake-up time and how many days a week you want to hit it."],
];

export default function FeaturesPage() {
  return (
    <>
      <Section
        level={1}
        title="Everything WakeLeap does to get you up"
        subtitle="An alarm clock first. The challenges are what make it work."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/features/${f.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <span className={`text-sm font-semibold ${f.premium ? "text-accent" : "text-[#236243]"}`}>
                  {f.premium ? "Premium" : "Free"}
                </span>
                <h2 className="mt-2 text-xl font-bold tracking-tight group-hover:text-accent">{f.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{f.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="And the basics, done properly" className="bg-surface">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {basics.map(([t, d]) => (
            <div key={t}>
              <dt className="font-semibold">{t}</dt>
              <dd className="mt-1 leading-relaxed text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="See it on a phone">
        <ScreenshotsCarousel />
        <StoreBadges className="mt-10" location="features_hub" />
      </Section>
    </>
  );
}
