import type { WeddingEvent } from "@/data/events";
import { getVenue } from "@/data/venues";
import { wedding } from "@/data/wedding";
import { eventStart } from "./utils";
import { venueLine } from "./maps";

const toStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

function range(ev: WeddingEvent) {
  const start = eventStart(ev.date, ev.time);
  const end = new Date(start.getTime() + ev.durationHours * 3600_000);
  return { start, end };
}

const details = (ev: WeddingEvent) =>
  `${ev.name} — ${wedding.title}.\n${ev.description}${ev.dressCode ? `\nDress code: ${ev.dressCode}` : ""}`;

export function googleCalendarUrl(ev: WeddingEvent): string {
  const { start, end } = range(ev);
  const venue = getVenue(ev.venueId);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.name} · ${wedding.title}`,
    dates: `${toStamp(start)}/${toStamp(end)}`,
    details: details(ev),
    location: `${venue.name}, ${venueLine(venue)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function buildIcs(ev: WeddingEvent): string {
  const { start, end } = range(ev);
  const venue = getVenue(ev.venueId);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.id}-${ev.date}@wedding-invitation`,
    `DTSTAMP:${toStamp(new Date())}`,
    `DTSTART:${toStamp(start)}`,
    `DTEND:${toStamp(end)}`,
    `SUMMARY:${esc(`${ev.name} · ${wedding.title}`)}`,
    `LOCATION:${esc(`${venue.name}, ${venueLine(venue)}`)}`,
    `DESCRIPTION:${esc(details(ev))}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Wedding celebration reminder",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(ev: WeddingEvent) {
  const blob = new Blob([buildIcs(ev)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
