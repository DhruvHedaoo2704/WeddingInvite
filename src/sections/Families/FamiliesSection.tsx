import { CornerOrnaments } from "@/components/Decor/CornerOrnaments";
import { Divider } from "@/components/Decor/Dividers";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { TransitionEdge } from "@/components/EventCard/TransitionEdge";
import { Reveal } from "@/components/ui/Reveal";
import { brideFamily, familiesCopy, groomFamily, type Family } from "@/data/family";

function FamilyBlock({ family }: { family: Family }) {
  const groomSide = family.side === "groom";
  return (
    <Reveal className="relative z-[3] text-center">
      <p className="font-cinzel text-[11px] tracking-[0.34em] text-gold-light">{family.heading.toUpperCase()}</p>
      <h3 className="mt-1 font-display text-[1.7rem] italic leading-tight">{family.surname} Family</h3>

      <dl className="mx-auto mt-3 max-w-xs space-y-1.5 font-body text-[0.92rem]">
        <div>
          <dt className="font-cinzel text-[10px] tracking-[0.28em] text-gold-light/80">{groomSide ? "SON OF" : "DAUGHTER OF"}</dt>
          <dd className="mt-0.5 text-[0.9rem] font-medium">
            {family.father}
            {family.mother && (
              <>
                <span className="mx-2 text-gold">&amp;</span>
                {family.mother}
              </>
            )}
          </dd>
        </div>
      </dl>
    </Reveal>
  );
}

/** SECTION 06 — Our Families. */
export function FamiliesSection() {
  return (
    <section
      id="families"
      className="relative overflow-hidden px-4 pb-15 pt-8 text-ivory"
      style={{ background: "linear-gradient(180deg, #24382C 0%, #314D3D 50%, #24382C 100%)" }}
      aria-labelledby="families-title"
    >
      <CornerOrnaments />
      <FloatingParticles kind="petal" count={9} seed={51} colors={["#F4C3CF", "#F8E3D3", "#E9A0B4"]} />
      <FloatingParticles kind="gold" mode="rise" count={8} seed={3} />

      <Reveal className="relative z-[3] text-center">
        <h2 id="families-title" className="mx-auto max-w-[18rem] font-cinzel text-[1.25rem] font-semibold leading-relaxed tracking-[0.18em] text-gold-light min-[380px]:text-[1.4rem]">
          {familiesCopy.eyebrow}
        </h2>
        <Divider kind="rose" className="mx-auto mt-2 h-6 w-48" color="#C6A15B" />
      </Reveal>

      <div className="mt-4 space-y-4">
        <FamilyBlock family={groomFamily} />
        <FamilyBlock family={brideFamily} />
      </div>

      <Reveal className="relative z-[3] mt-5 text-center">
        <Divider kind="lotus" className="mx-auto mb-2 h-6 w-44" color="#C6A15B" />
        <p className="mx-auto max-w-[19rem] font-display text-lg italic leading-relaxed text-ivory/95">{familiesCopy.blessing}</p>
      </Reveal>
      <TransitionEdge color="#F8F0E4" kind="rose" accent="#C6A15B" />
    </section>
  );
}
