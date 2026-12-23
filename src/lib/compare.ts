export type Comparison = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
  rows: [string, string, string][];
  verdict: string;
  faqs: { q: string; a: string }[];
};

export const comparisons: Comparison[] = [
  {
    slug: "wakeleap-vs-alarmy",
    title: "WakeLeap vs Alarmy",
    h1: "WakeLeap vs Alarmy: which mission alarm fits you?",
    description: "Two alarm clocks that make you finish a task. How they differ on challenges, faith features, privacy and price.",
    intro: [
      "WakeLeap and Alarmy work on the same idea: the alarm ends when you complete a task. Alarmy is the older and better known app. WakeLeap is newer and smaller.",
      "Alarmy changes its plans from time to time, so check its store page for current prices and features.",
    ],
    rows: [
      ["How the alarm ends", "Finish a challenge", "Finish a mission"],
      ["Challenges", "14, 5 of them free", "Several, including math, photo and shake"],
      ["Daily Bible or Quran verse", "Yes, free", "See its store listing"],
      ["Azan sound", "Yes, free", "See its store listing"],
      ["Photo checks", "On your phone, never uploaded", "See its privacy policy"],
      ["Ads", "None", "See its store listing"],
      ["Account", "Not needed", "See its store listing"],
      ["Price", "Free, optional Premium", "Free, optional subscription"],
      ["Platforms", "iPhone and Android", "iPhone and Android"],
    ],
    verdict:
      "Choose WakeLeap if you want no ads, a free daily verse or azan, and a simple app. Choose Alarmy if you prefer an app with a longer track record.",
    faqs: [
      {
        q: "Is WakeLeap a good alternative to Alarmy?",
        a: "Yes, if you want a mission alarm without ads or an account. Both are free to try, so set each one for a few mornings and keep the one that gets you up.",
      },
      {
        q: "Which challenges are free in WakeLeap?",
        a: "Math, shake, daily verse, type the phrase and photo.",
      },
    ],
  },
  {
    slug: "wakeleap-vs-sleep-as-android",
    title: "WakeLeap vs Sleep as Android",
    h1: "WakeLeap vs Sleep as Android",
    description: "One gets you out of bed, the other tracks how you slept. How to choose between them.",
    intro: [
      "Sleep as Android tracks your sleep and tries to wake you at a good moment. It also offers captcha tasks to stop the alarm.",
      "WakeLeap does not track sleep. It does one job, which is making sure you are up after the alarm rings, and it runs on iPhone as well as Android.",
    ],
    rows: [
      ["Main purpose", "Getting you out of bed", "Sleep tracking and smart wake-up"],
      ["Tasks to stop the alarm", "14 challenges, 5 of them free", "Captcha tasks"],
      ["Sleep tracking", "No", "Yes"],
      ["Daily Bible or Quran verse", "Yes, free", "See its store listing"],
      ["Price", "Free, optional Premium", "Free, optional paid upgrade"],
      ["Platforms", "iPhone and Android", "Android"],
    ],
    verdict:
      "Choose WakeLeap if waking up is the problem, or if you use an iPhone. Choose Sleep as Android if you want to understand your sleep.",
    faqs: [
      { q: "Does WakeLeap track sleep?", a: "No. It is an alarm clock with wake-up challenges." },
      {
        q: "Can I use both?",
        a: "Yes. You can track sleep in one app and set the alarm in the other. Just don't set the same alarm twice.",
      },
    ],
  },
  {
    slug: "wakeleap-vs-default-alarm",
    title: "WakeLeap vs your phone's alarm",
    h1: "WakeLeap vs the alarm already on your phone",
    description: "Your phone's alarm stops with one tap. When that is fine, and when you need something stronger.",
    intro: [
      "The clock app on your phone is reliable and simple. If you get up when it rings, you don't need another one.",
      "If you often switch it off without remembering, the single tap is the problem. WakeLeap replaces that tap with a challenge.",
    ],
    rows: [
      ["How the alarm ends", "Finish a challenge", "One tap"],
      ["Snooze", "Off, or your own limits with Premium", "Usually on by default"],
      ["Rings on silent", "Yes on iOS 26 and later, and on most Android phones", "Yes"],
      ["Streak", "Yes", "No"],
      ["Sounds", "26, 7 of them free", "Your phone's tones"],
      ["Price", "Free, optional Premium", "Free"],
    ],
    verdict: "Keep the default alarm if it works for you. Try WakeLeap if you sleep through it or snooze it.",
    faqs: [
      {
        q: "Should I keep my normal alarm as a backup?",
        a: "For the first few days, yes. Set it a few minutes later until you trust the new routine.",
      },
    ],
  },
];

export function getComparison(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}
