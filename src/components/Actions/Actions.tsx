import { CalendarPlus, ExternalLink, MapPin, MessageCircle, Share2 } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { WeddingEvent } from "@/data/events";
import type { Venue } from "@/data/venues";
import { downloadIcs, googleCalendarUrl } from "@/lib/calendar";
import { directionsUrl } from "@/lib/maps";
import { shareInvitation, whatsappShareUrl } from "@/lib/share";
import { cn } from "@/utils/cn";

type Variant = "gold" | "outline";
const cls = (variant: Variant) => (variant === "gold" ? "btn-gold" : "btn-outline");

export function ShareButton({ variant = "gold", className, style }: { variant?: Variant; className?: string; style?: CSSProperties }) {
  return (
    <button type="button" className={cn(cls(variant), className)} style={style} onClick={() => void shareInvitation()}>
      <Share2 size={16} aria-hidden="true" /> Share Invitation
    </button>
  );
}

export function WhatsAppButton({ variant = "outline", className, style }: { variant?: Variant; className?: string; style?: CSSProperties }) {
  return (
    <a className={cn(cls(variant), className)} style={style} href={whatsappShareUrl()} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={16} aria-hidden="true" /> WhatsApp
    </a>
  );
}

export function DirectionsButton({
  venue,
  variant = "gold",
  className,
  style,
  label = "Get Directions",
}: {
  venue: Venue;
  variant?: Variant;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <a
      className={cn(cls(variant), className)}
      style={style}
      href={directionsUrl(venue)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} to ${venue.name} (opens Google Maps)`}
    >
      <MapPin size={16} aria-hidden="true" /> {label}
    </a>
  );
}

/** Add-to-calendar with Google Calendar + .ics (Apple / Outlook) options. */
export function AddToCalendar({
  event,
  variant = "outline",
  className,
  style,
}: {
  event: WeddingEvent;
  variant?: Variant;
  className?: string;
  style?: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: Event) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative inline-block">
      <button
        type="button"
        className={cn(cls(variant), className)}
        style={style}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <CalendarPlus size={16} aria-hidden="true" /> Add to Calendar
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-1/2 z-30 mt-2 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-gold/60 bg-ivory text-maroon-deep shadow-2xl"
        >
          <a
            role="menuitem"
            href={googleCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-between gap-2 px-4 py-3 font-body text-sm hover:bg-gold-light/40"
            onClick={() => setOpen(false)}
          >
            Google Calendar <ExternalLink size={14} aria-hidden="true" />
          </a>
          <button
            role="menuitem"
            type="button"
            className="flex min-h-12 w-full items-center justify-between gap-2 border-t border-gold/30 px-4 py-3 text-left font-body text-sm hover:bg-gold-light/40"
            onClick={() => {
              downloadIcs(event);
              setOpen(false);
            }}
          >
            Apple / Outlook (.ics) <CalendarPlus size={14} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
