import { CalendarDays, Clock } from "lucide-react";
import { format, parseISO } from "date-fns";
import { useMemo } from "react";
import { WeddingPhotoFrame } from "@/components/EventCard/WeddingPhotoFrame";
import { Countdown } from "@/components/Countdown/Countdown";
import { AddToCalendar, ShareButton } from "@/components/Actions/Actions";
import { CornerOrnaments } from "@/components/Decor/CornerOrnaments";
import { Divider } from "@/components/Decor/Dividers";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { weddingEvent } from "@/data/events";
import { getVenue } from "@/data/venues";
import { wedding } from "@/data/wedding";
import { weddingImages } from "@/data/weddingImages";
import { eventStart, formatFullDate } from "@/lib/utils";

/** SECTION 03 — Wedding announcement with live countdown. */
export function AnnouncementSection() {
  const venue = getVenue(wedding.venueId);
  const target = useMemo(() => eventStart(wedding.date, wedding.time), []);

  return (
    <section
      id="announcement"
      className="paper-grain relative overflow-hidden px-6 pb-20 pt-20 text-center"
      style={{ background: "linear-gradient(180deg, #F8F0E4 0%, #F4E6D0 55%, #EEDCC1 100%)", color: "#681C2D" }}
      aria-labelledby="announcement-title"
    >
      <CornerOrnaments />
      <FloatingParticles kind="petal" count={12} seed={21} colors={["#E9A0B4", "#F4C3CF", "#D9B8A8", "#F8E3D3"]} />
      <FloatingParticles kind="marigold" count={4} seed={9} colors={["#F59A1C", "#FFB63D"]} />

      <Reveal className="relative z-[3]">
        <p className="font-cinzel text-[11px] font-medium tracking-[0.34em] text-gold-deep">TOGETHER WITH THEIR FAMILIES</p>
        <h2 id="announcement-title" className="mt-3 font-display text-[2.35rem] font-medium italic leading-[1.1] min-[380px]:text-[2.7rem]">
          The Wedding
          <br />
          Celebration
        </h2>
        <Divider kind="mandala" className="mx-auto mt-3 h-7 w-60" color="#B8893F" />
      </Reveal>

      <div className="relative z-[3] mt-8">
        <WeddingPhotoFrame photo={weddingImages.couple.main.src} label={weddingImages.couple.main.alt} />
      </div>

      <Stagger className="relative z-[3] mt-10" delay={0.05}>
        <StaggerItem>
          <p className="font-cinzel text-[1.7rem] font-semibold leading-tight tracking-wide min-[380px]:text-[1.95rem]">{wedding.groomName}</p>
        </StaggerItem>
        <StaggerItem>
          <p className="font-display text-5xl italic leading-none text-gold" aria-label="and">
            &amp;
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="font-cinzel text-[1.7rem] font-semibold leading-tight tracking-wide min-[380px]:text-[1.95rem]">{wedding.brideName}</p>
        </StaggerItem>
        <StaggerItem>
          <Divider kind="diamonds" className="mx-auto mt-5 h-6 w-52" color="#B8893F" />
        </StaggerItem>
        <StaggerItem>
          <div className="relative mx-auto mt-6 max-w-[19rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 -inset-y-3 rounded-[28px] opacity-70 blur-md"
              style={{ background: "radial-gradient(60% 70% at 50% 50%, rgba(198,161,91,0.45), transparent 72%)" }}
            />
            <div
              className="relative overflow-hidden rounded-2xl px-4 py-5"
              style={{
                border: "1.5px solid #C6A15B",
                background: "linear-gradient(160deg, rgba(255,252,244,0.95) 0%, rgba(248,240,228,0.95) 55%, rgba(244,229,199,0.95) 100%)",
                boxShadow: "0 14px 30px -14px rgba(104,28,45,0.45), inset 0 0 0 4px rgba(198,161,91,0.16)",
              }}
            >
              <svg viewBox="0 0 200 12" className="mx-auto h-3 w-36 text-gold-deep" fill="none" aria-hidden="true">
                <path d="M0,6 H78 M122,6 H200" stroke="currentColor" strokeWidth="1" />
                <path d="M100,1 L105,6 L100,11 L95,6Z" fill="currentColor" />
                <circle cx="88" cy="6" r="1.6" fill="currentColor" />
                <circle cx="112" cy="6" r="1.6" fill="currentColor" />
              </svg>
              <p className="mt-2 font-cinzel text-[9.5px] font-medium tracking-[0.4em] text-gold-deep">SAVE THE DATE</p>
              <time dateTime={wedding.date} className="mt-2 block">
                <span className="block font-display text-[1.85rem] font-semibold leading-none tracking-wide text-maroon min-[380px]:text-[2.05rem]">
                  {format(parseISO(wedding.date), "dd • MM • yyyy")}
                </span>
                <span className="mt-2 block font-cinzel text-[10.5px] tracking-[0.26em] text-gold-deep">
                  {formatFullDate(wedding.date).toUpperCase()}
                </span>
              </time>
              <svg viewBox="0 0 200 12" className="mx-auto mt-3 h-3 w-36 text-gold-deep" fill="none" aria-hidden="true">
                <path d="M0,6 H78 M122,6 H200" stroke="currentColor" strokeWidth="1" />
                <path d="M100,1 L105,6 L100,11 L95,6Z" fill="currentColor" />
                <circle cx="88" cy="6" r="1.6" fill="currentColor" />
                <circle cx="112" cy="6" r="1.6" fill="currentColor" />
              </svg>
            </div>
          </div>
        </StaggerItem>
        <StaggerItem>
          <ul className="mx-auto mt-5 max-w-xs space-y-3 font-body text-[0.95rem]">
            <li className="flex items-center justify-center gap-2.5">
              <Clock size={18} className="shrink-0 text-gold-deep" aria-hidden="true" />
              <time dateTime={wedding.time}>{wedding.timeLabel} onwards</time>
            </li>
            <li className="flex items-start justify-center gap-2.5">
              <CalendarDays size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                <span className="font-semibold">{venue.name}</span>
                <br />
                {venue.city}
              </span>
            </li>
          </ul>
        </StaggerItem>
      </Stagger>

      <Reveal className="relative z-[3] mt-10" delay={0.1}>
        <p className="mb-4 font-cinzel text-[10px] tracking-[0.38em] text-gold-deep">COUNTING DOWN TO SHUBH VIVAH</p>
        <Countdown target={target} tone="light" />
      </Reveal>

      <Reveal className="relative z-[3] mt-9 flex flex-col items-center gap-3 min-[420px]:flex-row min-[420px]:justify-center" delay={0.1}>
        <AddToCalendar event={weddingEvent} variant="gold" />
        <ShareButton variant="outline" style={{ color: "#681C2D" }} />
      </Reveal>
    </section>
  );
}
