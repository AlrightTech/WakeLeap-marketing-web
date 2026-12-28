import type { shots } from "@/lib/screenshots";

export type Feature = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  /** Needs WakeLeap Premium. */
  premium: boolean;
  /** App screen shown beside the text. */
  shot: keyof typeof shots;
  body: string[];
  bullets: string[];
  faqs: { q: string; a: string }[];
};

export const features: Feature[] = [
  {
    slug: "mission-alarm-clock",
    shot: "ring",
    title: "Mission alarm clock",
    h1: "A mission alarm clock that waits until you're awake",
    description: "Finish a task to switch the alarm off. Choose from 14 challenges for your brain, your body or your faith.",
    premium: false,
    body: [
      "A mission alarm clock asks you to complete a task before the alarm is over. A normal alarm stops with one tap, which is easy to do without really waking up. A task takes attention or movement, and that is usually enough to get you out of sleep.",
      "In WakeLeap you choose the challenge when you set the alarm. Math, shake, type the phrase, photo and the daily verse are free. Premium adds object hunt, make your bed, exercise, walk, memory, pattern, word scramble, spin and pick up.",
      "If one task isn't enough, line up several on the same alarm, free of charge. You finish them one after the other.",
    ],
    bullets: [
      "14 challenges, 5 of them free",
      "Brain, body, motion and faith categories",
      "Several challenges on one alarm, free",
      "Works without the internet",
    ],
    faqs: [
      {
        q: "Which challenge is best for heavy sleepers?",
        a: "One that gets you out of bed. Photo is free and can send you to the kitchen or the bathroom. You can add a math problem on top for free. With Premium, object hunt and walk also get you moving.",
      },
      {
        q: "Can I mute the alarm while I do the challenge?",
        a: "Each alarm has a Stop sound button setting. Turn it off if you want the sound to continue until the challenge is finished.",
      },
    ],
  },
  {
    slug: "math-alarm",
    shot: "math",
    title: "Math alarm",
    h1: "Math alarm clock: solve a problem to switch it off",
    description: "A quick sum with four answers. It takes about 15 seconds and a working brain.",
    premium: false,
    body: [
      "When the alarm rings, WakeLeap shows an arithmetic problem and four possible answers. Pick the right one and the alarm stops.",
      "It is the quickest challenge to set up and works well when you can't get out of bed straight away, for example when you share a room.",
    ],
    bullets: ["Free", "About 15 seconds", "No camera or movement needed", "Can be combined with other challenges"],
    faqs: [
      {
        q: "Is the math alarm free?",
        a: "Yes. Math is one of the five free challenges.",
      },
    ],
  },
  {
    slug: "shake-alarm",
    shot: "challenges",
    title: "Shake alarm",
    h1: "Shake alarm: shake your phone until it stops",
    description: "Set a number of shakes. WakeLeap counts them with your phone's motion sensor.",
    premium: false,
    body: [
      "Shaking the phone gets your arms moving and your heart rate up a little. The default is 15 shakes, and you can set anything from 5 to 50.",
      "The counter on the screen shows how many are left, so you always know when it will be over.",
    ],
    bullets: ["Free", "5 to 50 shakes, 15 by default", "Counted by the phone", "Works in the dark"],
    faqs: [
      {
        q: "How hard do I have to shake?",
        a: "A clear, firm shake counts. Small movements in bed do not.",
      },
    ],
  },
  {
    slug: "photo-mission",
    shot: "challenges",
    title: "Photo alarm",
    h1: "Photo alarm: get up and take a picture",
    description: "Photograph the sky, your kitchen, your bathroom, your room or your face to stop the alarm.",
    premium: false,
    body: [
      "Choose what to photograph when you set the alarm. In the morning you walk there, take the picture, and your phone checks that it shows the right thing.",
      "The check runs on the phone, with Apple Vision on iPhone and Google ML Kit on Android. The photo is never uploaded, and it is deleted after the alarm.",
      "If a good photo is refused twice, for example because the room is dark, you can choose to use it anyway. You won't be stuck with a ringing phone.",
    ],
    bullets: ["Free", "Sky, face, room, kitchen or bathroom", "Checked on your phone, offline", "Photos are deleted after the alarm"],
    faqs: [
      {
        q: "Can WakeLeap see my photos?",
        a: "No. The picture is checked on your phone and never sent to us or anyone else.",
      },
      {
        q: "What if it's still dark outside?",
        a: "Pick an indoor subject such as the kitchen or the bathroom, and switch the light on.",
      },
    ],
  },
  {
    slug: "bible-verse",
    shot: "challenges",
    title: "Bible verse alarm",
    h1: "Bible verse alarm: begin the day with scripture",
    description: "Read a short verse to switch the alarm off. A new one is waiting each day, free.",
    premium: false,
    body: [
      "Choose the daily verse challenge and pick the Bible. When the alarm rings, today's verse fills the screen. After a few seconds of reading you confirm it, and the alarm stops.",
      "Verses come from the World English Bible and are stored in the app, so they appear without the internet.",
      "Prefer the Quran? The same challenge offers daily ayat in Arabic with an English translation.",
    ],
    bullets: ["Free", "World English Bible", "A verse for each day", "Works offline"],
    faqs: [
      {
        q: "Which Bible translation does it use?",
        a: "The World English Bible, a modern public domain translation.",
      },
      {
        q: "Can I skip the verse?",
        a: "The confirm button opens after a few seconds, so there is time to read it.",
      },
    ],
  },
  {
    slug: "azan-alarm",
    shot: "sounds",
    title: "Azan and Quran alarm",
    h1: "Azan alarm: wake up for Fajr to the call to prayer",
    description: "Wake to the azan or Hayya 'ala as-salah, then read a daily ayah. All free.",
    premium: false,
    body: [
      "WakeLeap has two free sounds for Muslims: the azan, and Hayya 'ala as-salah on its own. Set either one on any alarm.",
      "Add the daily verse challenge, choose the Quran, and the alarm ends with an ayah in Arabic and its English translation by Marmaduke Pickthall.",
      "WakeLeap rings at the time you set. It does not calculate prayer times, so check your local Fajr time and update the alarm as it changes.",
    ],
    bullets: ["Azan and Hayya 'ala as-salah, free", "Daily ayah in Arabic and English", "Any challenge can follow the azan", "Works offline"],
    faqs: [
      {
        q: "Does WakeLeap calculate Fajr time?",
        a: "No. You choose the time yourself, and WakeLeap rings then.",
      },
      {
        q: "Does the full azan play?",
        a: "It plays in full on Android and while the app is open on iPhone. When the app is closed, iPhone alarm sounds are limited to about 30 seconds, so you hear the beginning.",
      },
    ],
  },
  {
    slug: "alarm-sounds",
    shot: "sounds",
    title: "Alarm sounds",
    h1: "26 alarm sounds, from soft piano to siren",
    description: "Gentle tones, melodies, nature and loud alarms. All 26 are free, and Premium adds your own music.",
    premium: false,
    body: [
      "Pick a sound for each alarm: something soft for the weekend, an airhorn for the 5 AM flight. You can listen to every sound before you choose it.",
      "All 26 built-in sounds are free, including Gentle Wake, Marimba Morning, Forest Morning, Airhorn, the azan and Hayya 'ala as-salah. Premium lets you use a song or recording from your phone.",
      "Fade-in starts the alarm quietly and builds up to the volume you set.",
    ],
    bullets: ["26 free sounds", "Your own music with Premium", "Fade-in", "Separate alarm volume"],
    faqs: [
      {
        q: "Which sound is the loudest?",
        a: "Try the high intensity group. It has the airhorn, a siren, a fire bell and more, all free.",
      },
    ],
  },
  {
    slug: "alarm-widgets",
    shot: "home",
    title: "Alarm widgets",
    h1: "Alarm widgets for your next alarm and your streak",
    description: "Check tomorrow's alarm without opening the app, on the home screen or the iPhone Lock Screen.",
    premium: false,
    body: [
      "There are three widgets: your next alarm, your wake-up streak, and both together. They update when you change an alarm or finish a morning.",
      "On iPhone you can also add them to the Lock Screen, so the next alarm is the last thing you see at night.",
    ],
    bullets: ["Free", "Next alarm, streak, or both", "Lock Screen widgets on iPhone", "iOS 16 or later, and Android"],
    faqs: [
      {
        q: "How do I add a widget?",
        a: "Touch and hold an empty spot on your home screen, open the widget list and search for WakeLeap.",
      },
    ],
  },
  {
    slug: "snooze-blocker",
    shot: "ring",
    title: "No-snooze alarm",
    h1: "A no-snooze alarm, unless you decide otherwise",
    description: "Snooze is off until you allow it, with limits you set the night before. Free.",
    premium: false,
    body: [
      "Snooze is off by default. The only way to finish the alarm is to finish the challenge.",
      "If you do want a few extra minutes, you can allow snooze and decide its length, from 1 to 30 minutes, and how many times you can use it. You make that choice in the evening, when you're awake enough to be honest.",
    ],
    bullets: ["Free, and off by default", "Snooze of 1 to 30 minutes if you allow it", "Up to 10 snoozes, or fewer", "Set separately for each alarm"],
    faqs: [
      {
        q: "Can I turn snooze on for free?",
        a: "Yes. Switch on Allow snooze when you set the alarm, then choose how long and how many times. Leave it off and the alarm ends only with the challenge.",
      },
    ],
  },
  {
    slug: "object-hunt",
    shot: "challenges",
    title: "Object hunt alarm",
    h1: "Object hunt alarm: find it, photograph it, you're up",
    description: "Walk to your toothbrush, the fridge or the front door and take a photo of it.",
    premium: true,
    body: [
      "Pick an object that is far from your bed. When the alarm rings you have to go to it and take its picture, and by then you are standing in another room.",
      "You can choose your toothbrush, the fridge, the sink, a coffee mug, your shoes, the front door, the kettle or a window. Your phone checks the photo itself, and nothing is uploaded.",
    ],
    bullets: ["8 objects to choose from", "Photo checked on your phone, offline", "Photos deleted after the alarm", "Part of Premium"],
    faqs: [
      {
        q: "What if my phone doesn't recognise the object?",
        a: "Try again with more light and the object in the middle of the frame. After two misses you can use the photo anyway.",
      },
    ],
  },
  {
    slug: "make-your-bed",
    shot: "challenges",
    title: "Make your bed alarm",
    h1: "Make your bed alarm: one good thing done already",
    description: "Make your bed, photograph it, and the alarm stops. It is hard to climb back in after that.",
    premium: true,
    body: [
      "When the alarm rings, WakeLeap gives you 30 seconds to make the bed before the camera opens. Then you take a photo to finish.",
      "Your phone checks that there is a bed in the picture. It doesn't grade your folding, so how neat it is stays between you and your pillow.",
    ],
    bullets: ["Time to make the bed first", "Photo checked on your phone, offline", "Photos deleted after the alarm", "Part of Premium"],
    faqs: [
      {
        q: "Can it tell whether the bed is actually made?",
        a: "No. It checks that the photo shows a bed, not how tidy it is.",
      },
    ],
  },
  {
    slug: "push-ups",
    shot: "challenges",
    title: "Push-up alarm",
    h1: "Push-up alarm: start the day with ten",
    description: "Set push-ups, squats or any exercise you like, and count the reps to stop the alarm.",
    premium: true,
    body: [
      "Name the exercise and the number of reps when you set the alarm, from 3 to 50. In the morning you tap once for each rep.",
      "The count is on trust: WakeLeap does not use the camera or sensors to check your form.",
    ],
    bullets: ["Any exercise you type in", "3 to 50 reps, 10 by default", "Tap to count each rep", "Part of Premium"],
    faqs: [
      {
        q: "Does it count push-ups automatically?",
        a: "No, you tap for each one. If you want movement the phone measures itself, try the free shake challenge, or walk in Premium.",
      },
    ],
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}
