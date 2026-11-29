import { CalendarDays, ChevronsDown, Clock, MapPin, Shirt } from "lucide-react";
import { useRef } from "react";
import { AddToCalendar, DirectionsButton } from "@/components/Actions/Actions";
import { Divider } from "@/components/Decor/Dividers";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { SceneSvg } from "@/components/Decor/SceneSvg";
import { Reveal } from "@/components/ui/Reveal";
import type { WeddingEvent } from "@/data/events";
import { getVenue } from "@/data/venues";
import { eventScenes } from "@/events/registry";
import { VIEW } from "@/events/helpers";
import { SaptapadiRow } from "@/events/Wedding/SaptapadiRow";
import { useParallax } from "@/hooks/useParallax";
import { venueLine } from "@/lib/maps";
import { formatDay, formatLongDate, pad2, scrollToId } from "@/lib/utils";
import { TransitionEdge } from "./TransitionEdge";
import { WeddingPhotoFrame } from "./WeddingPhotoFrame";

interface Props {
  event: WeddingEvent;
  next?: WeddingEvent;
  /** background colour of whatever follows the last ceremony */
  afterColor?: string;
}

/**
 * Reusable ceremony screen. Colours, particles and dividers come from the event's own
 * configuration (data/events.ts). The image area is the shared golden-arch photo frame
 * (WeddingPhotoFrame) with a curtain reveal — only Chandan & Mandap Pujan keep an
 * animated scene inside it; the other ceremonies show a clean empty frame (or a photo
 * when `photo` is set in data/events.ts).
 */
export function EventSection({ event, next, afterColor = "#F8F0E4" }: Props) {
  const { theme } = event;
  const venue = getVenue(event.venueId);
  const Scene = eventScenes[event.id];
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  useParallax(frameRef, sectionRef, -26);
  const total = 9;

  return (
    <section
      id={`event-${event.id}`}
      ref={sectionRef}
      className="paper-grain relative min-h-[100svh] overflow-hidden px-6 pb-32 pt-16 text-center"
      style={{ background: `linear-gradient(180deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%)`, color: theme.ink }}
      aria-labelledby={`event-${event.id}-title`}
    >
      {theme.particles.map((p, i) => (
        <FloatingParticles key={i} kind={p.kind} count={p.count} colors={p.colors} mode={p.mode} seed={event.number * 10 + i} />
      ))}

      <Reveal className="relative z-[3]">
        <p className="font-cinzel text-[10.5px] font-medium tracking-[0.34em]" style={{ color: theme.accent }}>
          ✦ {event.tagline.toUpperCase()} ✦
        </p>
        <p className="mt-2 font-cinzel text-[10px] tracking-[0.3em] opacity-75">
          CEREMONY {pad2(event.number)} OF {pad2(total)}
        </p>
        <p lang="hi" className="mt-2 font-deva text-[1.3rem] font-semibold leading-[1.6]" style={{ color: theme.accent }}>
          {event.hindi}
        </p>
        <h2
          id={`event-${event.id}-title`}
          className={`mx-auto mt-1 max-w-[20rem] font-display font-medium leading-[1.15] ${event.grand ? "text-[2.15rem] min-[380px]:text-[2.4rem]" : "text-[1.9rem] min-[380px]:text-[2.1rem]"}`}
        >
          {event.name}
        </h2>
        <Divider kind={theme.divider} className="mx-auto mt-3 h-7 w-60" color={theme.accent} />
      </Reveal>

      <div ref={frameRef} className="relative z-[3] mt-7">
        <WeddingPhotoFrame photo={event.photo} label={`Photo from the ${event.name}`}>
          {Scene && (
            <SceneSvg viewBox={VIEW} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
              <Scene />
            </SceneSvg>
          )}
        </WeddingPhotoFrame>
      </div>

      {event.id === "wedding" && <SaptapadiRow />}

      <Reveal className="relative z-[3] mt-9">
        <p className="mx-auto max-w-[20rem] font-display text-[1.1rem] italic leading-relaxed">{event.description}</p>
      </Reveal>

      <Reveal className="relative z-[3] mt-8" delay={0.05}>
        <div
          className="mx-auto max-w-[22rem] rounded-3xl px-5 py-6 text-left backdrop-blur-[2px]"
          style={{ background: theme.panel, border: `1px solid ${theme.accent2}`, boxShadow: `0 0 0 4px ${theme.accent2}22` }}
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-2.5">
              <CalendarDays size={18} className="mt-0.5 shrink-0" style={{ color: theme.accent }} aria-hidden="true" />
              <div>
                <p className="font-cinzel text-[10px] tracking-[0.2em]" style={{ color: theme.muted }}>
                  {formatDay(event.date).toUpperCase()}
                </p>
                <time dateTime={event.date} className="font-body text-[0.92rem] font-semibold leading-snug">
                  {formatLongDate(event.date)}
                </time>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock size={18} className="mt-0.5 shrink-0" style={{ color: theme.accent }} aria-hidden="true" />
              <div>
                <p className="font-cinzel text-[10px] tracking-[0.2em]" style={{ color: theme.muted }}>
                  TIME
                </p>
                <time dateTime={event.time} className="font-body text-[0.92rem] font-semibold">
                  {event.timeLabel}
                </time>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 border-t pt-4" style={{ borderColor: `${theme.accent2}88` }}>
            <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: theme.accent }} aria-hidden="true" />
            <div>
              <p className="font-cinzel text-[10px] tracking-[0.2em]" style={{ color: theme.muted }}>
                VENUE
              </p>
              <p className="font-body text-[0.95rem] font-semibold leading-snug">{venue.name}</p>
              <address className="font-body text-[0.85rem] not-italic leading-snug opacity-85">{venueLine(venue)}</address>
            </div>
          </div>

          {event.dressCode && (
            <div className="mt-4 flex items-start gap-2.5 border-t pt-4" style={{ borderColor: `${theme.accent2}88` }}>
              <Shirt size={18} className="mt-0.5 shrink-0" style={{ color: theme.accent }} aria-hidden="true" />
              <div>
                <p className="font-cinzel text-[10px] tracking-[0.2em]" style={{ color: theme.muted }}>
                  DRESS CODE
                </p>
                <p className="font-body text-[0.9rem] leading-snug">{event.dressCode}</p>
              </div>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal className="relative z-[3] mt-7 flex flex-col items-center gap-3 min-[420px]:flex-row min-[420px]:justify-center" delay={0.05}>
        <DirectionsButton venue={venue} variant="gold" />
        <AddToCalendar event={event} variant="outline" style={{ color: theme.ink }} />
      </Reveal>

      <Reveal className="relative z-[3] mt-8" delay={0.05}>
        <button
          type="button"
          onClick={() => scrollToId(next ? `event-${next.id}` : "venue")}
          className="group mx-auto flex min-h-12 flex-col items-center gap-1 px-4 font-cinzel text-[10.5px] tracking-[0.28em]"
          style={{ color: theme.ink }}
        >
          <span className="opacity-80">{next ? "NEXT CEREMONY" : "CONTINUE"}</span>
          <span className="font-display text-[1rem] normal-case italic tracking-normal" style={{ color: theme.accent }}>
            {next ? next.name.split("—").pop()?.trim() : "Venue & Directions"}
          </span>
          <ChevronsDown size={20} className="mt-0.5 motion-safe:animate-bounce" style={{ color: theme.accent }} aria-hidden="true" />
        </button>
      </Reveal>

      <TransitionEdge color={next ? next.theme.bgFrom : afterColor} kind={theme.divider} accent={theme.accent2} />
    </section>
  );
}
