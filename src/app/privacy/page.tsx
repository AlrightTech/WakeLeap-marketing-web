import { buildMetadata } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/site";
import LegalPage, { type LegalBlock } from "@/components/LegalPage";

export const metadata = buildMetadata({
  title: "Privacy Policy | WakeLeap",
  description:
    "WakeLeap has no accounts. Alarms, settings and challenge photos stay on your phone. What the app stores, which permissions it uses and how to delete your data.",
  path: "/privacy",
});

const blocks: LegalBlock[] = [
  {
    paragraphs: [
      "This policy explains how Dialed Labs Inc. (we, us) handles information in the WakeLeap app for iPhone and Android, and on this website.",
      "In short: WakeLeap has no accounts, your alarms and photos stay on your phone, and we do not sell personal information.",
    ],
  },
  {
    heading: "What the app stores on your phone",
    list: [
      "Alarms: time, days, label, sound, challenges and snooze settings.",
      "Your preferences, streak, weekly goal and XP.",
      "Audio you choose as an alarm sound.",
      "Whether Premium is active on this phone.",
    ],
  },
  {
    paragraphs: ["The app does not send this information to us."],
  },
  {
    heading: "Challenge photos",
    paragraphs: [
      "The photo, object hunt and make your bed challenges use your camera. The picture is checked on your phone, using Apple Vision on iPhone and Google ML Kit on Android. It is not uploaded, and it is deleted after the alarm.",
      "ML Kit may send Google technical information, such as device type and performance, to keep the service working. That does not include the picture.",
    ],
  },
  {
    heading: "Purchases",
    paragraphs: [
      "Premium subscriptions are sold and billed by Apple or Google. We never receive your card details. The app asks the store whether a subscription is active so it can unlock Premium.",
      "Apple and Google handle store and payment information under their own privacy policies.",
    ],
  },
  {
    heading: "Permissions",
    list: [
      "Alarms and notifications, to ring at the time you set.",
      "Camera, only for photo challenges.",
      "Audio files, only if you choose your own alarm sound.",
      "Motion sensors, for challenges such as shake, walk and spin.",
      "On Android: starting after a reboot, showing over the lock screen and, if you allow it, running without battery limits, so alarms are not missed.",
    ],
  },
  {
    heading: "This website",
    paragraphs: [
      "This website uses Google Tag Manager and Google Analytics to count visits and clicks on the store buttons. These services may set cookies and process your IP address and browser details. You can block them in your browser settings.",
    ],
  },
  {
    heading: "Deleting your data",
    paragraphs: [
      "Uninstall WakeLeap, or clear its storage in Android settings, and the data it kept on your phone is removed. If you have emailed us, you can ask us to delete that conversation.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Depending on where you live, including the EU, the UK and California, you may have the right to access, correct or delete personal information we hold about you. Email us and we will reply within 30 days.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "WakeLeap is not directed to children under 13, and we do not knowingly collect personal information from them.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: ["If this policy changes, we will update this page and the date at the top."],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="December 23, 2026" blocks={blocks} email={SUPPORT_EMAIL} />;
}
