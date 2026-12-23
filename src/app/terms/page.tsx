import { buildMetadata } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/site";
import LegalPage, { type LegalBlock } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Terms of Service | WakeLeap",
  description: "Terms for using WakeLeap, including how Premium subscriptions, the free trial, renewal and cancellation work.",
  path: "/terms",
});

const blocks: LegalBlock[] = [
  {
    paragraphs: [
      "These terms cover your use of WakeLeap, provided by Dialed Labs Inc. (we, us). By using the app you agree to them.",
    ],
  },
  {
    heading: "Using the app",
    paragraphs: [
      "WakeLeap is for personal, non-commercial use. Please do not misuse it, try to reverse engineer it or interfere with how it works.",
    ],
  },
  {
    heading: "Free and Premium",
    paragraphs: [
      "WakeLeap is free to download and use. WakeLeap Premium is an optional subscription, monthly or yearly, that unlocks more features. The price for your country is shown in the app before you buy.",
    ],
    list: [
      "Payment is charged to your Apple or Google account when you confirm the purchase, or when a free trial ends.",
      "The yearly plan may start with a 3-day free trial for new subscribers. Cancel before it ends and you will not be charged.",
      "Subscriptions renew automatically at the current price unless you cancel at least 24 hours before the end of the period.",
      "You can manage or cancel in your App Store or Google Play account settings. Premium stays active until the end of the period you paid for.",
      "Refunds are handled by Apple or Google under their own policies.",
    ],
  },
  {
    heading: "Alarms and your safety",
    paragraphs: [
      "Whether an alarm rings depends on your phone, its settings, battery and permissions. Do not rely on WakeLeap alone when missing an alarm could cause serious harm or loss.",
      "Some challenges ask you to move or exercise. Choose ones that are safe for you, and stop if you feel unwell.",
    ],
  },
  {
    heading: "Disclaimer",
    paragraphs: [
      "WakeLeap is provided as is, without warranties of any kind. To the extent the law allows, we are not liable for missed alarms or for damages resulting from use of the app.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms. If you keep using WakeLeap after a change, you accept the new version.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of Service" updated="December 23, 2026" blocks={blocks} email={SUPPORT_EMAIL} />;
}
