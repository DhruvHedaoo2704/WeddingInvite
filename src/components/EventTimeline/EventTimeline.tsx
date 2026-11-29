import { ChevronRight } from "lucide-react";
import { events } from "@/data/events";
import { useActiveSection } from "@/hooks/useActiveSection";
import { formatDay, scrollToId } from "@/lib/utils";
import { cn } from "@/utils/cn";
import { format, parseISO } from "date-fns";

const ids = events.map((e) => `event-${e.id}`);

/** Clickable wedding timeline — tap any ceremony to jump straight to it. */
export function EventTimeline() {
  const active = useActiveSection(ids);
  return (
    <nav aria-label="Wedding timeline" className="relative mx-auto mt-8 max-w-sm text-left">
      <div className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-gold/20 via-gold to-gold/20" aria-hidden="true" />
      <ol className="space-y-1.5">
        {events.map((e) => {
          const isActive = active === `event-${e.id}`;
          return (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => scrollToId(`event-${e.id}`)}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "relative flex min-h-[62px] w-full items-center gap-4 rounded-2xl pr-3 text-left transition-colors",
                  isActive ? "bg-gold/15" : "hover:bg-gold/10"
                )}
              >
                <span
                  className="relative z-[1] flex h-[54px] w-[54px] shrink-0 flex-col items-center justify-center rounded-full border-2 font-cinzel leading-none shadow-md"
                  style={{ background: `linear-gradient(160deg, ${e.theme.bgFrom}, ${e.theme.bgTo})`, borderColor: e.theme.accent2, color: e.theme.ink }}
                >
                  <span className="text-[1.05rem] font-bold">{format(parseISO(e.date), "d")}</span>
                  <span className="mt-0.5 text-[0.55rem] tracking-[0.18em]">{format(parseISO(e.date), "MMM").toUpperCase()}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-cinzel text-[0.9rem] font-semibold leading-tight text-maroon">{e.name.split("—")[0].trim()}</span>
                  <span className="mt-0.5 block font-body text-[0.76rem] text-maroon/70">
                    {formatDay(e.date)} · {e.timeLabel}
                  </span>
                </span>
                <ChevronRight size={18} className="shrink-0 text-gold-deep" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
