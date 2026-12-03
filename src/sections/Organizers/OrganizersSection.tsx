import { motion } from "motion/react";
import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Divider } from "@/components/Decor/Dividers";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { weddingFamily, type OrganizerGroup, type OrganizerMember } from "@/data/family";
import { weddingImages } from "@/data/weddingImages";

const portraitStyle = (size: number, height: number) => ({
  width: size,
  height,
  background: "radial-gradient(circle at 50% 30%, #FFF8E6 0%, #F5E3B4 62%, #E9CD8E 100%)",
  boxShadow: "0 14px 28px -10px rgba(104,28,45,0.4), inset 0 0 0 3px rgba(255,255,255,0.35)",
});

/** Portrait frame — shows the supplied photo or an empty frame until one is available. */
function PortraitCircle({
  member,
  size,
  height = size,
  ellipse = false,
  mask = true,
  delay = 0,
}: {
  member?: OrganizerMember;
  size: number;
  height?: number;
  ellipse?: boolean;
  mask?: boolean;
  delay?: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [imageFailed, setImageFailed] = useState(false);
  const cls = "relative overflow-hidden rounded-full border-[3px] border-gold";
  const image = member?.photo && !imageFailed ? (
    <img
      src={member.photo}
      alt={member.name || "Organizer portrait"}
      className="h-full w-full object-cover"
      loading="lazy"
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  ) : null;
  if (!mask) {
    return (
      <div ref={ref} className={cls} style={portraitStyle(size, height)}>
        {image}
      </div>
    );
  }
  return (
    <div ref={ref} className="relative" style={{ width: size, height }}>
      <motion.div
        className={`${cls} absolute inset-0`}
        style={portraitStyle(size, height)}
        initial={{ clipPath: ellipse ? "ellipse(0% 0% at 50% 50%)" : "circle(0% at 50% 50%)", opacity: 0 }}
        animate={inView ? { clipPath: ellipse ? "ellipse(50% 50% at 50% 50%)" : "circle(100% at 50% 50%)", opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {image}
      </motion.div>
    </div>
  );
}

/** Portrait circle with the member's name and relation (hidden when not provided). */
function Portrait({
  member,
  size,
  height = size,
  ellipse = false,
  mask = true,
  delay = 0,
}: {
  member?: OrganizerMember;
  size: number;
  height?: number;
  ellipse?: boolean;
  mask?: boolean;
  delay?: number;
}) {
  return (
    <div className="flex flex-col items-center">
      <PortraitCircle member={member} size={size} height={height} ellipse={ellipse} mask={mask} delay={delay} />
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
function SiblingRow({ group }: { group: OrganizerGroup }) {
  const isBrothers = group.id === "brothers";
  const count = Math.max(group.slots ?? 0, group.members.length);
  const slots: OrganizerMember[] = Array.from({ length: count }, (_, i) => group.members[i] ?? { name: "" });
  return (
    <div>
      <Reveal>
        <h3 className="font-display text-[1.7rem] italic leading-tight">{group.heading}</h3>
        <Divider kind="diamonds" className="mx-auto mt-1 h-5 w-36" color="#B8893F" />
      </Reveal>
      <Stagger
        className={`mt-3 flex items-start justify-center ${isBrothers ? "flex-wrap gap-x-2 gap-y-4 min-[380px]:gap-x-4" : "gap-2 min-[380px]:gap-4"}`}
        delay={0.1}
        gap={0.18}
      >
        {slots.map((member, i) => (
          <StaggerItem key={`${group.id}-${i}`}>
            {member.photo ? (
              <Portrait
                member={member}
                size={isBrothers ? 140 : 78}
                height={isBrothers ? 190 : undefined}
                ellipse={isBrothers}
                mask={isBrothers}
              />
            ) : (
              <p className="max-w-[9rem] pt-3 text-center font-display text-[1.02rem] italic leading-tight">{member.name}</p>
            )}
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

/** SECTION — The families behind the celebration (organizers). */
export function OrganizersSection() {
  const { parents, brothers, sisters } = weddingFamily.organizers;
  const parentsPortrait: OrganizerMember = {
    name: parents.members.map((member) => member.name).filter(Boolean).join(" & "),
    relation: "Groom's Parents",
    photo: weddingImages.family.groom.src,
  };

  return (
    <section
      id="organizers"
      className="paper-grain relative overflow-hidden px-4 pb-8 pt-8 text-center"
      style={{ background: "linear-gradient(180deg, #F8F0E4 0%, #F5E8D2 100%)", color: "#681C2D" }}
      aria-labelledby="organizers-title"
    >
      <Reveal className="relative z-[3]">
        <h2 id="organizers-title" className="mx-auto max-w-[19rem] font-display text-[2rem] italic leading-[1.15]">
          Our Family
        </h2>
        <Divider kind="lotus" className="mx-auto mt-2 h-6 w-48" color="#B8893F" />
      </Reveal>

      <div className="relative z-[3] mt-4">
        <Reveal>
          <h3 className="font-display text-[1.55rem] italic leading-tight">{parents.heading}</h3>
        </Reveal>
        <div className="mt-3 flex justify-center">
          <Portrait member={parentsPortrait} size={180} height={240} ellipse />
        </div>
      </div>

      <Divider kind="diamonds" className="relative z-[3] mx-auto mt-4 h-5 w-44" color="#B8893F" />

      <div className="relative z-[3] mt-4">
        <SiblingRow group={brothers} />
      </div>
      <div className="relative z-[3] mt-4">
        <SiblingRow group={sisters} />
      </div>
    </section>
  );
}
