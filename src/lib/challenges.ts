/** The 14 wake-up challenges in WakeLeap 1.1.2, in the order the app shows them. */
export type Challenge = {
  id: string;
  name: string;
  desc: string;
  category: "Brain" | "Body" | "Motion" | "Faith";
  premium: boolean;
  /** App artwork in /public/challenges. Challenges without artwork use an emoji, as in the app. */
  image?: string;
  emoji?: string;
  tile: "lavender" | "sky" | "mint" | "sun";
  href?: string;
};

export const challenges: Challenge[] = [
  { id: "math", name: "Math", desc: "Solve a sum to switch the alarm off.", category: "Brain", premium: false, image: "/challenges/math.webp", tile: "lavender", href: "/features/math-alarm" },
  { id: "shake", name: "Shake", desc: "Shake your phone until you reach the count.", category: "Motion", premium: false, image: "/challenges/shake.webp", tile: "sky", href: "/features/shake-alarm" },
  { id: "verse", name: "Daily verse", desc: "Read today's verse from the Bible or the Quran.", category: "Faith", premium: false, emoji: "📖", tile: "sun", href: "/features/bible-verse" },
  { id: "phrase", name: "Type the phrase", desc: "Type your morning affirmation exactly.", category: "Brain", premium: false, image: "/challenges/typePhrase.webp", tile: "lavender" },
  { id: "photo", name: "Photo", desc: "Get up and photograph the sky, your kitchen or your face.", category: "Body", premium: false, emoji: "📸", tile: "mint", href: "/features/photo-mission" },
  { id: "hunt", name: "Object hunt", desc: "Walk to your toothbrush or the fridge and take its photo.", category: "Body", premium: true, emoji: "🔍", tile: "mint", href: "/features/object-hunt" },
  { id: "bed", name: "Make your bed", desc: "Make it, then photograph it.", category: "Body", premium: true, emoji: "🛏️", tile: "mint", href: "/features/make-your-bed" },
  { id: "exercise", name: "Exercise", desc: "Do your push-ups, squats or any move you choose.", category: "Body", premium: true, image: "/challenges/exercise.webp", tile: "mint", href: "/features/push-ups" },
  { id: "walk", name: "Walk", desc: "Take 30 steps away from your pillow.", category: "Body", premium: true, image: "/challenges/walk.webp", tile: "mint" },
  { id: "memory", name: "Memory", desc: "Match every pair of cards.", category: "Brain", premium: true, image: "/challenges/memory.webp", tile: "lavender" },
  { id: "pattern", name: "Pattern", desc: "Repeat the glowing sequence.", category: "Brain", premium: true, image: "/challenges/pattern.webp", tile: "lavender" },
  { id: "scramble", name: "Word scramble", desc: "Put the letters of a morning word in order.", category: "Brain", premium: true, image: "/challenges/scramble.webp", tile: "lavender" },
  { id: "spin", name: "Spin", desc: "Turn around once while holding your phone.", category: "Motion", premium: true, image: "/challenges/spinCircle.webp", tile: "sky" },
  { id: "pickup", name: "Pick up", desc: "Lay your phone flat, then lift it.", category: "Motion", premium: true, image: "/challenges/flatPickup.webp", tile: "sky" },
];

export const freeChallenges = challenges.filter((c) => !c.premium);
export const premiumChallenges = challenges.filter((c) => c.premium);

/** Free and Premium, row by row. Used on the pricing page and in llms-facing copy. */
export const planRows: { label: string; free: string | boolean; premium: string | boolean }[] = [
  { label: "Alarms with repeat days and labels", free: "Unlimited", premium: "Unlimited" },
  { label: "Wake-up challenges", free: "5", premium: "All 14" },
  { label: "Challenges on one alarm", free: "Several in a row", premium: "Several in a row" },
  { label: "Alarm sounds", free: "All 26, including the azan", premium: "All 26" },
  { label: "Your own music or audio", free: false, premium: true },
  { label: "Snooze", free: "Off, or your own limits", premium: "Off, or your own limits" },
  { label: "Daily Bible or Quran verse", free: true, premium: true },
  { label: "Morning streak and weekly goal", free: true, premium: true },
  { label: "Home and Lock Screen widgets", free: true, premium: true },
  { label: "Fade-in, volume and vibration controls", free: true, premium: true },
  { label: "Works offline", free: true, premium: true },
  { label: "Ads", free: "None", premium: "None" },
];
