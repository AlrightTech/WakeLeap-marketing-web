import Image from "next/image";
import { buildMetadata, JsonLd, softwareApplicationSchema } from "@/lib/seo";
import { APP_STORE_LISTING_NAME, MIN_ANDROID, MIN_IOS, PLAY_STORE_LISTING_NAME } from "@/lib/site";
import StoreBadges from "@/components/StoreBadges";
import Section from "@/components/Section";
import FAQ from "@/components/FAQ";
import ScreenshotsCarousel from "@/components/ScreenshotsCarousel";

export const metadata = buildMetadata({
  title: "Download WakeLeap for iPhone and Android",
  description:
    "Get WakeLeap, the alarm clock you switch off by finishing a challenge. Free on the App Store (iOS 15+) and Google Play (Android 8.0+).",
  path: "/download",
  keywords: ["download wakeleap", "alarm clock app download", "mission alarm clock download"],
});

const faqs = [
  {
    q: "What is the app called in the stores?",
    a: `It is "${APP_STORE_LISTING_NAME}" on the App Store and "${PLAY_STORE_LISTING_NAME}" on Google Play. It used to be called Wayk on Google Play.`,
  },
  {
    q: "Is it free to download?",
    a: "Yes. The free plan has 5 challenges, all 26 alarm sounds, snooze, streaks and widgets, with no ads. Premium is optional.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Alarms, challenges and photo checks all run on your phone.",
  },
];

const permissions = [
  ["Alarms and notifications", "So the alarm can ring at the time you set. On iOS 26 and later this is Apple's alarm permission."],
  ["Camera", "Only for the photo, object hunt and make your bed challenges."],
  ["Motion", "Only for challenges that count movement, such as walk."],
  ["Battery optimisation (Android)", "Optional. It stops some phones from closing the app overnight."],
];

export default function DownloadPage() {
  return (
    <>
      <JsonLd data={[softwareApplicationSchema()]} />
      <Section
        level={1}
        title="Get WakeLeap and set tomorrow's alarm"
        subtitle="Free on the App Store and Google Play."
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <StoreBadges size="lg" location="download_page" />
            <p className="mt-5 text-muted">
              Needs {MIN_IOS} or {MIN_ANDROID}.
            </p>
          </div>
          <div className="hidden items-center gap-5 rounded-3xl border border-border bg-surface p-5 md:flex">
            <Image
              src="/qr-download.png"
              alt="QR code that opens WakeLeap in the App Store or Google Play"
              width={132}
              height={132}
            />
            <p className="max-w-[12rem] text-sm leading-relaxed text-muted">
              Reading this on a computer? Scan the code with your phone to open the right store.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What it looks like" className="bg-surface">
        <ScreenshotsCarousel />
      </Section>

      <Section title="Permissions it asks for">
        <dl className="max-w-3xl divide-y divide-border">
          {permissions.map(([t, d]) => (
            <div key={t} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="font-semibold">{t}</dt>
              <dd className="text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Before you download">
        <div className="max-w-3xl">
          <FAQ items={faqs} />
        </div>
      </Section>
    </>
  );
}
