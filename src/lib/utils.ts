import { format, parseISO } from "date-fns";
import { wedding } from "@/data/wedding";

/** True for any value that still contains a [PLACEHOLDER] token */
export const isPlaceholder = (value?: string): boolean => !!value && /\[[^\]]+\]/.test(value);

/** First letter of a name — "[GROOM_NAME]" → "G" */
export const initialOf = (name: string): string =>
  (name.replace(/[^A-Za-z\u0900-\u097F]/g, "")[0] ?? "•").toUpperCase();

export const formatDay = (iso: string) => format(parseISO(iso), "EEEE");
export const formatShortDate = (iso: string) => format(parseISO(iso), "d MMM");
export const formatLongDate = (iso: string) => format(parseISO(iso), "d MMMM yyyy");
export const formatFullDate = (iso: string) => format(parseISO(iso), "EEEE, d MMMM yyyy");

/** Absolute instant of an event given its local date/time in the wedding's timezone */
export const eventStart = (date: string, time: string): Date =>
  new Date(`${date}T${time}:00${wedding.utcOffset}`);

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Deterministic PRNG so particle layouts do not change between renders */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const hashString = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
