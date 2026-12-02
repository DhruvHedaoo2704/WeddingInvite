import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Mandala } from "@/components/Decor/Mandala";
import { SvgDefs } from "@/components/Decor/SvgDefs";
import { FloatingMusicPlayer } from "@/components/FloatingMusicPlayer/FloatingMusicPlayer";
import { NavigationDrawer } from "@/components/NavigationDrawer/NavigationDrawer";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { Toaster } from "@/components/ui/Toaster";
import { wedding } from "@/data/wedding";
import { MusicProvider } from "@/hooks/useMusic";
import { ScrollTrigger } from "@/hooks/useParallax";
import { usePageVisibility } from "@/hooks/usePageVisibility";
import { inviteUrl } from "@/lib/share";
import { AnnouncementSection } from "@/sections/Announcement/AnnouncementSection";
import { BrideSection } from "@/sections/Bride/BrideSection";
import { ClosingSection } from "@/sections/Closing/ClosingSection";
import { DeveloperShowcaseSection } from "@/sections/DeveloperShowcase/DeveloperShowcaseSection";
import { EventsSection } from "@/sections/Events/EventsSection";
import { FamiliesSection } from "@/sections/Families/FamiliesSection";
import { GaneshSection } from "@/sections/Ganesh/GaneshSection";
import { GroomSection } from "@/sections/Groom/GroomSection";
import { OpeningSection } from "@/sections/Opening/OpeningSection";
import { OrganizersSection } from "@/sections/Organizers/OrganizersSection";
import { VenueSection } from "@/sections/Venue/VenueSection";

type Stage = "envelope" | "revealing" | "open";

/** Side panel for large screens — the invitation itself stays a centred mobile column. */
function DesktopAside() {
  return (
    <>
      <aside className="pointer-events-none fixed inset-y-0 left-0 z-[1] hidden w-[calc((100vw-480px)/2)] flex-col items-center justify-center gap-6 px-8 text-center text-ivory xl:flex">
        <Mandala spin className="absolute left-1/2 top-1/2 w-[34rem] -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.08]" />
        <p className="relative font-cinzel text-xs tracking-[0.4em] text-gold-light">YOU ARE INVITED</p>
        <p className="relative font-display text-3xl italic leading-snug">
          {wedding.groomName}
          <span className="mt-1 block text-lg text-gold-light/90">({wedding.groomNickname})</span>
          <br />
          <span className="text-gold">&amp;</span>
          <br />
          {wedding.brideName}
          <span className="mt-1 block text-lg text-gold-light/90">({wedding.brideNickname})</span>
        </p>
        <div className="relative rounded-2xl border border-gold/70 bg-ivory p-3">
          <QRCodeSVG value={inviteUrl() || "https://example.com"} size={112} bgColor="#F8F0E4" fgColor="#681C2D" marginSize={0} title="QR code to open this invitation on your phone" />
        </div>
        <p className="relative max-w-[14rem] font-body text-xs leading-relaxed text-ivory/70">Designed for mobile — scan to open it on your phone for the best experience.</p>
      </aside>
      <aside className="pointer-events-none fixed inset-y-0 right-0 z-[1] hidden w-[calc((100vw-480px)/2)] items-center justify-center xl:flex" aria-hidden="true">
        <Mandala spin className="w-[30rem] translate-x-1/3 text-gold opacity-[0.07]" />
      </aside>
    </>
  );
}

export default function App() {
  const [stage, setStage] = useState<Stage>("envelope");
  usePageVisibility();

  useEffect(() => {
    document.title = `${wedding.title} · Wedding Invitation`;
  }, []);

  // Scroll is locked while the envelope is showing.
  useEffect(() => {
    document.documentElement.classList.toggle("locked", stage !== "open");
    if (stage === "envelope") window.scrollTo(0, 0);
  }, [stage]);

  const onReveal = useCallback(() => setStage((s) => (s === "envelope" ? "revealing" : s)), []);
  const onDone = useCallback(() => {
    setStage("open");
    window.setTimeout(() => ScrollTrigger.refresh(), 250);
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const mounted = stage !== "envelope";

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <SvgDefs />
        <div className="desktop-backdrop" aria-hidden="true" />
        <DesktopAside />

        <div className="app-column relative z-[2]">
          {mounted && (
            <main>
              <GaneshSection active={stage === "open" || stage === "revealing"} />
              <AnnouncementSection />
              <GroomSection />
              <BrideSection />
              <FamiliesSection />
              <EventsSection />
              <VenueSection />
              <OrganizersSection />
              <ClosingSection />
              <DeveloperShowcaseSection />
            </main>
          )}
        </div>

        {stage === "open" && (
          <>
            <ScrollProgress />
            <NavigationDrawer />
            <FloatingMusicPlayer />
          </>
        )}

        {stage !== "open" && <OpeningSection onReveal={onReveal} onDone={onDone} />}
        <Toaster />
      </MusicProvider>
    </MotionConfig>
  );
}
