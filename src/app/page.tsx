import Link from "next/link";
import { buildMetadata, JsonLd, softwareApplicationSchema } from "@/lib/seo";
import StoreBadges from "@/components/StoreBadges";
import HeroVisual from "@/components/HeroVisual";
import Section from "@/components/Section";
import FAQ from "@/components/FAQ";
import ScreenshotsCarousel from "@/components/ScreenshotsCarousel";
import ChallengeCard from "@/components/ChallengeCard";
import PlanCards from "@/components/PlanCards";
import Sunny from "@/components/Sunny";
import { freeChallenges, premiumChallenges } from "@/lib/challenges";
import { MIN_ANDROID, MIN_IOS, PREMIUM } from "@/lib/site";

export const metadata = buildMetadata({
  title: "WakeLeap: Alarm Clock With Challenges for Heavy Sleepers",
  description:
    "An alarm clock you switch off by finishing a challenge: solve math, shake your phone, take a photo or read a daily verse. Free on iPhone and Android.",
  path: "/",
  keywords: [
    "alarm clock app",
    "mission alarm",
    "alarm app for heavy sleepers",
    "math alarm clock",
    "no snooze alarm",
    "azan alarm",
    "bible verse alarm",
    "wake up on first alarm",
  ],
});

const homeFaqs = [
  {
    q: "What is WakeLeap?",
    a: "WakeLeap is an alarm clock app for iPhone and Android. When the alarm rings, you finish a wake-up challenge to switch it off, such as solving a math problem, shaking your phone, taking a photo or reading a daily verse.",
  },
  {
    q: "Is WakeLeap free?",
    a: `Yes, the app is free to download and use, with 5 challenges, 7 alarm sounds, streaks and widgets, and no ads. WakeLeap Premium adds the other 9 challenges, several challenges on one alarm, snooze options, every sound and your own music. In the US it costs ${PREMIUM.yearly} a year with a ${PREMIUM.trialDays}-day free trial, or ${PREMIUM.monthly} a month.`,
  },
  {
    q: "Can I silence the alarm while I do the challenge?",
    a: "That is up to you. Each alarm has a Stop sound button setting. Leave it on to mute the sound while you work, or turn it off so the alarm keeps ringing until the challenge is done.",
  },
  {
    q: "Will the alarm ring when my iPhone is on silent?",
    a: "On iOS 26 and later, yes: WakeLeap uses Apple's AlarmKit, so alarms ring through silent mode and Focus like the Clock app. On older versions of iOS, keep silent mode off at night. On Android, WakeLeap uses the system alarm volume, which rings when the phone is silenced on most devices.",
  },
  {
    q: "What happens to the photos I take?",
    a: "They are checked on your phone, never uploaded, and deleted after the alarm.",
  },
  {
    q: "Does it need the internet or an account?",
    a: "No. There is no account, and alarms, challenges and photo checks work offline. You only need a connection to download the app or to buy Premium.",
  },
  {
    q: "Which phones does it run on?",
    a: `iPhones with ${MIN_IOS} and phones with ${MIN_ANDROID}. Widgets need iOS 16 or later.`,
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={[softwareApplicationSchema()]} />

      <section>
        <div className="container-x grid items-center gap-14 pb-14 pt-12 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-20">
          <div>
            <h1 className="max-w-xl text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
              The alarm you can&apos;t switch off half asleep
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-xl">
              WakeLeap is an alarm clock for heavy sleepers. Solve a sum, shake your phone or get up and take a photo.
              Then it stops.
            </p>
            <StoreBadges size="lg" className="mt-8" location="home_hero" />
            <p className="mt-5 text-sm text-muted">Free to download. No ads, no account.</p>
          </div>
          <HeroVisual />
        </div>
      </section>

      <Section
        title="14 ways to make sure you're up"
        subtitle="Pick a challenge for each alarm. Five are free, and Premium opens the rest."
      >
        <h3 className="text-lg font-semibold">Free</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {freeChallenges.map((c) => (
            <li key={c.id}>
              <ChallengeCard challenge={c} />
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-lg font-semibold">With Premium</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {premiumChallenges.map((c) => (
            <li key={c.id}>
              <ChallengeCard challenge={c} />
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-muted">
          Still sleeping through it? Premium lets you put several challenges on one alarm, so a sum is followed by a walk
          to the kitchen.
        </p>
      </Section>

      <Section title="Set it tonight, in under a minute" className="bg-surface">
        <ScreenshotsCarousel />
      </Section>

      <Section title="Made for real mornings">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-tile-sky p-7 md:p-9">
            <h3 className="text-2xl font-bold tracking-tight">Rings on silent</h3>
            <p className="mt-3 leading-relaxed text-foreground/80">
              On iOS 26 and later, alarms use Apple&apos;s AlarmKit and ring through silent mode and Focus, like the Clock
              app. On Android they play on the system alarm volume.
            </p>
          </div>
          <div className="rounded-3xl bg-tile-mint p-7 md:p-9">
            <h3 className="text-2xl font-bold tracking-tight">Photos stay on your phone</h3>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Your phone checks the picture itself, without the internet. Nothing is uploaded, and the photo is deleted
              after the alarm.
            </p>
          </div>
          <div className="rounded-3xl bg-tile-sun p-7 md:p-9">
            <h3 className="text-2xl font-bold tracking-tight">A free azan, and a verse to start with</h3>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Wake to the azan or Hayya &apos;ala as-salah, both free. Or let the alarm end with a daily verse from the
              Quran or the Bible, whichever you choose.
            </p>
            <Link href="/features/azan-alarm" className="mt-5 inline-block font-semibold text-accent hover:underline">
              About the azan alarm
            </Link>
          </div>
          <div className="rounded-3xl bg-tile-lavender p-7 md:p-9">
            <h3 className="text-2xl font-bold tracking-tight">Your streak on the home screen</h3>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Every morning you finish adds a day. Widgets show the next alarm and your streak, on the iPhone Lock Screen
              too.
            </p>
            <Link href="/features/alarm-widgets" className="mt-5 inline-block font-semibold text-accent hover:underline">
              See the widgets
            </Link>
          </div>
        </div>
      </Section>

      <Section
        id="pricing"
        title="Start free. Go Premium if you need a harder push."
      >
        <PlanCards location="home_pricing" />
      </Section>

      <Section title="Questions">
        <div className="max-w-3xl">
          <FAQ items={homeFaqs} />
        </div>
      </Section>

      <section className="container-x pb-4">
        <div className="flex flex-col items-center rounded-[2rem] bg-[#ffe0cc] px-6 py-14 text-center md:py-20">
          <Sunny className="h-32 w-32 animate-sunny-float" />
          <h2 className="mt-6 max-w-xl text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Tomorrow, get up the first time it rings
          </h2>
          <StoreBadges size="lg" className="mt-8 items-center" location="home_bottom_cta" />
        </div>
      </section>
    </>
  );
}
