import { CornerOrnaments } from "@/components/Decor/CornerOrnaments";
import { Divider } from "@/components/Decor/Dividers";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { EventSection } from "@/components/EventCard/EventSection";
import { TransitionEdge } from "@/components/EventCard/TransitionEdge";
import { EventTimeline } from "@/components/EventTimeline/EventTimeline";
import { Reveal } from "@/components/ui/Reveal";
import { events } from "@/data/events";

/** SECTION 07 — Wedding celebrations: timeline + nine individually themed ceremonies. */
export function EventsSection() {
  return (
    <div>
      <section
        id="events"
        className="paper-grain relative overflow-hidden px-4 pb-12 pt-10 text-center"
        style={{ background: "linear-gradient(180deg, #F8F0E4 0%, #F5E8D2 100%)", color: "#681C2D" }}
        aria-labelledby="events-title"
      >
        <CornerOrnaments />
        <FloatingParticles kind="marigold" count={6} seed={77} colors={["#F59A1C", "#FFB63D"]} />
        <Reveal className="relative z-[3]">
          <p className="font-cinzel text-[11px] tracking-[0.36em] text-gold-deep">THE CELEBRATIONS</p>
          <h2 id="events-title" className="mx-auto mt-2 max-w-[18rem] font-display text-[2.1rem] italic leading-[1.15]">
            Nine Ceremonies, One Beautiful Story
          </h2>
          <Divider kind="sparkle" className="mx-auto mt-2 h-6 w-52" color="#B8893F" />
          <p className="mx-auto mt-2 max-w-[19rem] font-body text-[0.92rem] leading-relaxed text-maroon/80">
            From the first stroke of henna to the grand reception — tap any ceremony to jump straight to it.
          </p>
        </Reveal>
        <div className="relative z-[3]">
          <EventTimeline />
        </div>
        <TransitionEdge color={events[0].theme.bgFrom} kind="vine" accent="#C6A15B" />
      </section>

      {events.map((event, i) => (
        <EventSection key={event.id} event={event} next={events[i + 1]} afterColor="#F8F0E4" />
      ))}
    </div>
  );
}
