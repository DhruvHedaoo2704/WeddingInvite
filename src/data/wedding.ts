/**
 * CENTRAL WEDDING CONFIGURATION
 * Edit the values in the src/data/*.ts files — no names, dates, or addresses
 * are hardcoded inside components.  Anything in [SQUARE_BRACKETS] is a clearly
 * marked placeholder waiting for real details.
 */

export const wedding = {
  /** Shown in the browser tab, share sheets and WhatsApp messages */
  title: "The Wedding of Rahul Barapatre & Nisha Dhakate",

  groomName: "Rahul Barapatre",
  brideName: "Nisha Dhakate",
  groomNickname: "Chetan",
  brideNickname: "Ranu",

  /** Main wedding ceremony (Shubh Vivah) — YYYY-MM-DD and 24h HH:mm */
  date: "2027-01-01",
  time: "19:10",
  timeLabel: "7:10 PM",
  /** Used to compute the countdown & calendar entries in a single absolute instant */
  utcOffset: "+05:30",
  timezoneLabel: "IST",

  /** Wedding venue (resolved from src/data/venues.ts) */
  venueId: "wedding-venue",

  /** Add public/audio/music.mp3 to use it; otherwise the built-in ambient score plays */
  musicUrl: "/audio/music.mp3",

  /** Public URL of the deployed invitation (used by the QR code). Empty = current page URL */
  siteUrl: "",

  shareText:
    "You are warmly invited to the wedding celebration of Rahul Barapatre & Nisha Dhakate — nine beautiful ceremonies, one beautiful journey. Open your illustrated invitation:",
} as const;

export const blessings = {
  invocation: "॥ श्री गणेशाय नमः ॥",
  shloka: [
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  ],
  blessing:
    "With the blessings of Lord Ganesha, we joyfully invite you to celebrate the beginning of a beautiful new journey.",
} as const;

export const closing = {
  eyebrow: "A JOURNEY OF LOVE BEGINS",
  message:
    "Your presence and blessings mean the world to us. We warmly invite you and your family to celebrate these precious moments as we begin a beautiful new chapter.",
} as const;
