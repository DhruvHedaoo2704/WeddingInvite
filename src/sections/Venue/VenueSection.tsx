import { BedDouble, CarFront, MapPinned } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { DirectionsButton } from "@/components/Actions/Actions";
import { CornerOrnaments } from "@/components/Decor/CornerOrnaments";
import { Divider } from "@/components/Decor/Dividers";
import { Reveal } from "@/components/ui/Reveal";
import { events } from "@/data/events";
import { venues, type Venue } from "@/data/venues";
import { embedUrl, venueLine } from "@/lib/maps";
import { makePlaceholder } from "@/lib/placeholderArt";
import { formatShortDate, scrollToId } from "@/lib/utils";
import { cn } from "@/utils/cn";

const tints: Record<string, [string, string]> = {
  "wedding-venue": ["#8A1C30", "#3F0E1B"],
  "bride-home": ["#F3DCD3", "#D6A59F"],
  "groom-home": ["#DCE8C6", "#A9C389"],
  "reception-venue": ["#F8EBD0", "#D9B567"],
};

function MapPlaceholder() {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-gold/60 bg-[#EFE3C9]">
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#EFE3C9" />
        <path d="M-10,180 C60,140 120,200 200,150 S300,120 340,140" stroke="#fff" strokeWidth="14" fill="none" />
        <path d="M60,-10 C80,60 40,120 90,250" stroke="#fff" strokeWidth="10" fill="none" />
        <path d="M200,-10 C190,60 240,100 230,250" stroke="#fff" strokeWidth="8" fill="none" />
        <circle cx="250" cy="50" r="34" fill="#CFE0B5" />
        <path d="M0,60 C40,40 90,70 130,40" stroke="#B7D3E6" strokeWidth="16" fill="none" />
        <path d="M160,100 q0,-26 -0.01,-26" />
        <g transform="translate(150 110)">
          <path d="M0,0 C-18,-24 -18,-44 0,-44 C18,-44 18,-24 0,0Z" fill="#B3182F" stroke="#681C2D" />
          <circle cx="0" cy="-30" r="6" fill="#F8F0E4" />
        </g>
      </svg>
      <p className="relative z-[1] mx-6 rounded-xl bg-ivory/90 px-4 py-3 text-center font-body text-[0.82rem] text-maroon-deep shadow">
        The interactive map appears here once this venue’s address is confirmed. “Get Directions” still opens Google Maps.
      </p>
    </div>
  );
}

function VenueDetails({ venue }: { venue: Venue }) {
  const mapSrc = embedUrl(venue);
  const photo = useMemo(
    () =>
      venue.photo ??
      makePlaceholder({ w: 800, h: 520, from: (tints[venue.id] ?? tints["wedding-venue"])[0], to: (tints[venue.id] ?? tints["wedding-venue"])[1], motif: "arch", label: venue.label }),
    [venue]
  );
  const hosted = events.filter((e) => e.venueId === venue.id);

  return (
    <div className="text-left">
      <div className="overflow-hidden rounded-3xl border-2 border-gold shadow-xl">
        <img src={photo} alt={`${venue.name} — venue photograph`} width={800} height={520} loading="lazy" decoding="async" className="aspect-[800/520] w-full object-cover" />
      </div>

      <h3 className="mt-4 text-center font-display text-[1.65rem] italic leading-tight">{venue.name}</h3>
      <address className="mt-1 text-center font-body text-[0.95rem] not-italic leading-relaxed text-maroon/80">{venueLine(venue)}</address>

      <div className="mt-4">
        {mapSrc ? (
          <iframe
            title={`Map of ${venue.name}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-2xl border border-gold/60"
            allowFullScreen
          />
        ) : (
          <MapPlaceholder />
        )}
      </div>

      <div className="mt-3 flex justify-center">
        <DirectionsButton venue={venue} variant="gold" />
      </div>

      <dl className="mt-5 space-y-3 font-body text-[0.92rem]">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold bg-gold/15 text-gold-deep">
            <CarFront size={18} aria-hidden="true" />
          </span>
          <div>
            <dt className="font-cinzel text-[10px] tracking-[0.26em] text-gold-deep">PARKING</dt>
            <dd className="mt-0.5 leading-snug text-maroon-deep/90">{venue.parking}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold bg-gold/15 text-gold-deep">
            <BedDouble size={18} aria-hidden="true" />
          </span>
          <div>
            <dt className="font-cinzel text-[10px] tracking-[0.26em] text-gold-deep">NEARBY ACCOMMODATION</dt>
            <dd className="mt-0.5 leading-snug text-maroon-deep/90">{venue.accommodation}</dd>
          </div>
        </div>
      </dl>

      {hosted.length > 0 && (
        <div className="mt-5">
          <p className="text-center font-cinzel text-[10px] tracking-[0.3em] text-gold-deep">CEREMONIES AT THIS VENUE</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {hosted.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => scrollToId(`event-${e.id}`)}
                  className="min-h-10 rounded-full border border-gold/70 bg-white/50 px-3.5 font-body text-[0.78rem] text-maroon transition hover:bg-gold/20"
                >
                  {e.name.split("—")[0].trim()} · {formatShortDate(e.date)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** SECTION 08 — Venue & directions, with configurable venues per ceremony. */
export function VenueSection() {
  const [active, setActive] = useState(venues[0].id);
  const venue = venues.find((v) => v.id === active) ?? venues[0];

  return (
    <section
      id="venue"
      className="paper-grain relative overflow-hidden px-4 pb-12 pt-10 text-center"
      style={{ background: "linear-gradient(180deg, #F8F0E4 0%, #EFE3CC 100%)", color: "#681C2D" }}
      aria-labelledby="venue-title"
    >
      <CornerOrnaments />
      <Reveal className="relative z-[3]">
        <p className="font-cinzel text-[11px] tracking-[0.36em] text-gold-deep">VENUE &amp; DIRECTIONS</p>
        <h2 id="venue-title" className="mt-2 font-display text-[2.1rem] italic leading-[1.15]">
          Where We Celebrate
        </h2>
        <Divider kind="mandala" className="mx-auto mt-2 h-6 w-48" color="#B8893F" />
        <p className="mx-auto mt-2 flex max-w-[19rem] items-center justify-center gap-2 font-body text-[0.9rem] text-maroon/80">
          <MapPinned size={16} className="shrink-0 text-gold-deep" aria-hidden="true" /> Different ceremonies, different places — choose a venue below.
        </p>
      </Reveal>

      <div className="relative z-[3] -mx-4 mt-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" style={{ WebkitOverflowScrolling: "touch" }}>
        <div role="tablist" aria-label="Venues" className="mx-auto flex w-max gap-2">
          {venues.map((v) => (
            <button
              key={v.id}
              id={`venue-tab-${v.id}`}
              role="tab"
              type="button"
              aria-selected={active === v.id}
              aria-controls="venue-panel"
              onClick={() => setActive(v.id)}
              className={cn(
                "min-h-11 whitespace-nowrap rounded-full border px-4 font-cinzel text-[0.74rem] font-semibold tracking-[0.1em] transition",
                active === v.id ? "border-maroon bg-maroon text-ivory shadow-md" : "border-gold/70 bg-white/50 text-maroon"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div id="venue-panel" role="tabpanel" aria-labelledby={`venue-tab-${active}`} className="relative z-[3] mt-4">
        <AnimatePresence mode="wait">
          <motion.div key={venue.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            <VenueDetails venue={venue} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
