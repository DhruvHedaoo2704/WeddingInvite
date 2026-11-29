import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { Person } from "@/components/Characters/SimplePeople";
import { Divider } from "@/components/Decor/Dividers";
import { SceneSvg } from "@/components/Decor/SceneSvg";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { weddingFamily, type OrganizerGroup, type OrganizerMember } from "@/data/family";

/** Illustrated figure used when no portrait photo has been supplied yet. */
interface FigureSpec {
  kind: "woman" | "man";
  cloth: string;
  cloth2?: string;
  trim?: string;
  head?: "bun" | "short" | "veil" | "turban" | "grey";
  flip?: boolean;
}

const parentFigures: FigureSpec[] = [
  { kind: "man", cloth: "#E9DCBB", cloth2: "#F8F2E4", head: "grey", trim: "#C9A862" },
  { kind: "woman", cloth: "#B3496A", cloth2: "#E6C77E", head: "bun", trim: "#E6C77E" },
];

const brotherFigures: FigureSpec[] = [
  { kind: "man", cloth: "#E9DCBB", cloth2: "#F8F2E4", head: "short", trim: "#C9A862" },
  { kind: "man", cloth: "#DCE8C6", cloth2: "#F8F2E4", head: "short", trim: "#6F9360" },
  { kind: "man", cloth: "#F3DCD3", cloth2: "#F8F2E4", head: "short", trim: "#B76E79" },
];

const circleStyle = (size: number) => ({
  width: size,
  height: size,
  background: "radial-gradient(circle at 50% 30%, #FFF8E6 0%, #F5E3B4 62%, #E9CD8E 100%)",
  boxShadow: "0 14px 28px -10px rgba(104,28,45,0.4), inset 0 0 0 3px rgba(255,255,255,0.35)",
});

/** Circular portrait — a real photo when supplied, otherwise the illustrated character. */
function PortraitCircle({
  member,
  figure,
  size,
  mask = true,
  delay = 0,
}: {
  member?: OrganizerMember;
  figure: FigureSpec;
  size: number;
  mask?: boolean;
  delay?: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const inner = member?.photo ? (
    <img src={member.photo} alt={member.name} className="h-full w-full object-cover" loading="lazy" decoding="async" />
  ) : (
    <SceneSvg viewBox="-55 -182 110 116" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" threshold={0.05}>
      <Person {...figure} />
    </SceneSvg>
  );
  const cls = "relative overflow-hidden rounded-full border-[3px] border-gold";
  if (!mask) {
    return (
      <div ref={ref} className={cls} style={circleStyle(size)}>
        {inner}
      </div>
    );
  }
  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <motion.div
        className={`${cls} absolute inset-0`}
        style={circleStyle(size)}
        initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
        animate={inView ? { clipPath: "circle(100% at 50% 50%)", opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {inner}
      </motion.div>
    </div>
  );
}

/** Portrait circle with the member's name and relation (hidden when not provided). */
function Portrait({
  member,
  figure,
  size,
  mask = true,
  delay = 0,
}: {
  member?: OrganizerMember;
  figure: FigureSpec;
  size: number;
  mask?: boolean;
  delay?: number;
}) {
  return (
    <div className="flex flex-col items-center">
      <PortraitCircle member={member} figure={figure} size={size} mask={mask} delay={delay} />
      {member?.name && (
        <p className="mt-3 max-w-[9rem] text-center font-display text-[1.02rem] italic leading-tight">{member.name}</p>
      )}
      {member?.name && member?.relation && (
        <p className="mt-1 font-cinzel text-[9px] tracking-[0.28em] text-gold-deep">{member.relation.toUpperCase()}</p>
      )}
    </div>
  );
}

/** Brothers / Sisters — a row of portrait slots with a coordinated staggered entrance. */
function SiblingRow({ group, figures }: { group: OrganizerGroup; figures: FigureSpec[] }) {
  const count = Math.max(group.slots ?? 0, group.members.length);
  const slots: OrganizerMember[] = Array.from({ length: count }, (_, i) => group.members[i] ?? { name: "" });
  return (
    <div>
      <Reveal>
        <h3 className="font-display text-[1.7rem] italic leading-tight">{group.heading}</h3>
        <Divider kind="diamonds" className="mx-auto mt-1 h-5 w-36" color="#B8893F" />
      </Reveal>
      <Stagger className="mt-3 flex items-start justify-center gap-2 min-[380px]:gap-4" delay={0.1} gap={0.18}>
        {slots.map((member, i) => (
          <StaggerItem key={`${group.id}-${i}`}>
            <Portrait member={member} figure={figures[i % figures.length]} size={78} mask={false} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

/** SECTION — The families behind the celebration (organizers). */
export function OrganizersSection() {
  const { parents, brothers } = weddingFamily.organizers;

  return (
    <section
      id="organizers"
      className="paper-grain relative overflow-hidden px-4 pb-10 pt-10 text-center"
      style={{ background: "linear-gradient(180deg, #F8F0E4 0%, #F5E8D2 100%)", color: "#681C2D" }}
      aria-labelledby="organizers-title"
    >
      <Reveal className="relative z-[3]">
        <h2 id="organizers-title" className="mx-auto max-w-[19rem] font-display text-[2rem] italic leading-[1.15]">
          Our Family
        </h2>
        <Divider kind="lotus" className="mx-auto mt-2 h-6 w-48" color="#B8893F" />
      </Reveal>

      <div className="relative z-[3] mt-5">
        <Reveal>
          <h3 className="font-display text-[1.55rem] italic leading-tight">{parents.heading}</h3>
        </Reveal>
        <div className="mt-3 flex items-start justify-center gap-4 min-[380px]:gap-6">
          {parents.members.map((member, i) => (
            <Portrait key={member.name || i} member={member} figure={parentFigures[i % parentFigures.length]} size={124} delay={i * 0.25} />
          ))}
        </div>
      </div>

      <Divider kind="diamonds" className="relative z-[3] mx-auto mt-5 h-5 w-44" color="#B8893F" />

      <div className="relative z-[3] mt-4">
        <SiblingRow group={brothers} figures={brotherFigures} />
      </div>
    </section>
  );
}
