/** Real WakeLeap 1.1.0 screens, captured from the iPhone app. */
export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const shot = (name: string, caption: string, alt: string): Screenshot => ({
  src: `/app/${name}.webp`,
  alt,
  caption,
  width: 660,
  height: 1434,
});

export const shots = {
  ring: shot("ring", "The alarm rings", "WakeLeap alarm ringing at 06:30 with two challenges, math and shake, and a Start missions button"),
  math: shot("math", "Finish the challenge", "WakeLeap math challenge asking 38 minus 13 with four answers while the alarm rings"),
  home: shot("home", "See your week", "WakeLeap home screen with a 6:30 AM weekday alarm, an 8:00 AM weekend alarm and a 12-day streak"),
  challenges: shot("challenges", "Pick how you wake up", "WakeLeap challenge list with math, shake, daily verse, type the phrase, photo and object hunt"),
  sounds: shot("sounds", "Choose your sound", "WakeLeap alarm sound list with gentle, marimba, piano and bell tones"),
};

export const screenshots: Screenshot[] = [shots.challenges, shots.ring, shots.math, shots.home, shots.sounds];
