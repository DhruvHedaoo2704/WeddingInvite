import { useRef } from "react";
import { WeddingPhotoFrame } from "@/components/EventCard/WeddingPhotoFrame";
import { Divider } from "@/components/Decor/Dividers";
import { Sprig } from "@/components/Decor/Flora";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { SceneSvg } from "@/components/Decor/SceneSvg";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import type { PersonProfile } from "@/data/couple";
import { useParallax } from "@/hooks/useParallax";

export interface ProfileTheme {
  id: string;
  eyebrow: string;
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  chip: string;
  leaf: string;
  leaf2: string;
  dividerColor: string;
}

/**
 * Shared, deliberately minimal layout for "Meet the Groom" and "Meet the Bride":
 * photograph (same golden-arch frame + curtain reveal as the ceremonies), name,
 * and two warm lines. Nothing else.
 */
export function ProfileSection({ person, theme }: { person: PersonProfile; theme: ProfileTheme }) {
  const leavesRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useParallax(leavesRef, sectionRef, -60);

  return (
    <section
      id={theme.id}
      ref={sectionRef}
      className="paper-grain relative overflow-hidden px-4 pb-10 pt-10"
      style={{ background: theme.bg, color: theme.ink }}
      aria-labelledby={`${theme.id}-name`}
    >
      {/* swaying leaves */}
      <div ref={leavesRef} className="pointer-events-none absolute inset-x-0 -bottom-16 -top-16">
        <SceneSvg viewBox="0 0 390 700" className="h-full w-full" preserveAspectRatio="xMidYMid slice" threshold={0.05}>
          <g>
            <Sprig x={14} y={150} rot={18} len={130} c={theme.leaf} className="anim-sway" />
            <Sprig x={380} y={260} rot={-20} len={150} c={theme.leaf2} className="anim-sway" style={{ animationDelay: "-2s" }} />
            <Sprig x={20} y={640} rot={14} len={120} c={theme.leaf2} className="anim-sway" style={{ animationDelay: "-3s" }} />
            <Sprig x={376} y={690} rot={-16} len={130} c={theme.leaf} className="anim-sway" style={{ animationDelay: "-1s" }} />
          </g>
        </SceneSvg>
      </div>
      <FloatingParticles kind="leaf" count={7} seed={person.role === "groom" ? 31 : 41} colors={[theme.leaf, theme.leaf2]} />

      <Reveal className="relative z-[3] text-center">
        <p className="font-cinzel text-[11px] font-medium tracking-[0.36em]" style={{ color: theme.accent }}>
          {theme.eyebrow}
        </p>
        <h2
          id={`${theme.id}-name`}
          className="mx-auto mt-2 max-w-full font-cinzel text-[1.4rem] font-semibold leading-tight tracking-normal [overflow-wrap:anywhere] min-[360px]:text-[1.55rem] min-[400px]:text-[1.7rem]"
        >
          {person.fullName}
        </h2>
        <p className="mt-1 font-display text-[1.05rem] italic" style={{ color: theme.accent }}>
          ({person.nickname})
        </p>
        <Divider kind="lotus" className="mx-auto mt-2 h-6 w-48" color={theme.dividerColor} />
      </Reveal>

      <div className="relative z-[3] mt-5">
        <WeddingPhotoFrame photo={person.portrait} label={`Portrait of ${person.fullName}`} />
      </div>

      <Stagger className="relative z-[3] mx-auto mt-5 max-w-[21rem] space-y-1" delay={0.05} gap={0.14}>
        <StaggerItem>
          <div className="mx-auto flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10" style={{ background: `${theme.accent}80` }} />
            <svg viewBox="-12 -12 24 24" className="h-4 w-4" fill="none" style={{ color: theme.accent }}>
              <path d="M0,2 C-5,-3 -5,-9 0,-12 C5,-9 5,-3 0,2Z" fill="currentColor" opacity="0.85" />
            </svg>
            <span className="h-px w-10" style={{ background: `${theme.accent}80` }} />
          </div>
        </StaggerItem>
        {person.introLines.map((line) => (
          <StaggerItem key={line}>
            <p className="text-center font-display text-[1.08rem] italic leading-relaxed" style={{ color: theme.ink }}>
              {line}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
