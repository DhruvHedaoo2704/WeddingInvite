import { motion } from "motion/react";
import { Home } from "lucide-react";
import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { CornerOrnaments } from "@/components/Decor/CornerOrnaments";
import { Divider } from "@/components/Decor/Dividers";
import { Lotus } from "@/components/Decor/Flora";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { TransitionEdge } from "@/components/EventCard/TransitionEdge";
import { Reveal } from "@/components/ui/Reveal";
import { brideFamily, familiesCopy, groomFamily, type Family } from "@/data/family";
import { weddingImages, type WeddingImageSlot } from "@/data/weddingImages";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Premium vertical oval portrait frame:
 * thin double golden border, ornamental crest and flourishes, soft golden glow,
 * and a graceful staged reveal (frame → photograph → glow → floral accents).
 * Empty until the photograph is uploaded — never a broken image.
 */
function FamilyPortrait({ slot, caption }: { slot: WeddingImageSlot; caption: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });
  const [failed, setFailed] = useState(false);
  const showPhoto = !failed;

  return (
    <div ref={ref} className="relative mx-auto mt-4 w-[min(58vw,210px)]">
      <div className="relative aspect-[3/4] w-full">
        {/* soft golden glow behind the frame */}
        <motion.div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[50%]"
          style={{ background: "radial-gradient(closest-side, rgba(232,211,160,0.55), rgba(198,161,91,0) 72%)" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 0.6] } : undefined}
          transition={{ duration: 1.8, delay: 0.3, ease: "easeOut", times: [0, 0.3, 1] }}
        />

        {/* outer ring of the double border */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[50%] border border-[#C6A15B]/75"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.8, ease }}
        />

        {/* photo well — inner ring of the double border */}
        <motion.div
          className="absolute inset-[7px] overflow-hidden rounded-[50%] border-[2.5px] border-[#C6A15B]"
          style={{
            background: "radial-gradient(120% 90% at 50% 25%, #FDF6E7 0%, #F4E7CB 62%, #EBD6AC 100%)",
            boxShadow: "inset 0 0 26px rgba(184,137,63,0.28)",
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.08, ease }}
        >
          {showPhoto ? (
            <motion.img
              src={slot.src}
              alt={slot.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: slot.objectPosition ?? "50% 38%" }}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              initial={{ opacity: 0, scale: 1.12, clipPath: "inset(44% 0% 44% 0%)" }}
              animate={inView ? { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" } : undefined}
              transition={{ duration: 1, delay: 0.3, ease }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center" role="img" aria-label={`${caption} — photograph coming soon`}>
              <svg viewBox="-30 -30 60 60" className="h-16 w-16 opacity-25" aria-hidden="true">
                <Lotus x={0} y={4} s={0.52} c1="#C6A15B" c2="#E8D3A0" stroke="#B8893F" />
              </svg>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function FamilyBlock({ family }: { family: Family }) {
  const groomSide = family.side === "groom";
  const slot = groomSide ? weddingImages.family.groom : weddingImages.family.bride;
  return (
    <Reveal className="relative z-[3] text-center">
      <p className="font-cinzel text-[11px] tracking-[0.34em] text-gold-light">{family.heading.toUpperCase()}</p>
      <h3 className="mt-1 font-display text-[1.55rem] italic leading-tight">{family.surname} Family</h3>

      <FamilyPortrait slot={slot} caption={`${family.surname} family`} />

      <dl className="mx-auto mt-4 max-w-xs space-y-1.5 font-body text-[0.92rem]">
        <div>
          <dt className="font-cinzel text-[10px] tracking-[0.28em] text-gold-light/80">{groomSide ? "SON OF" : "DAUGHTER OF"}</dt>
          <dd className="mt-0.5 text-base font-medium">
            {family.father}
            {family.mother && (
              <>
                <span className="mx-2 text-gold">&amp;</span>
                {family.mother}
              </>
            )}
          </dd>
        </div>
        {family.residence && (
          <div className="flex items-start justify-center gap-2 text-ivory/90">
            <Home size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
            <dd>{family.residence}</dd>
          </div>
        )}
      </dl>
    </Reveal>
  );
}

/** SECTION 06 — Our Families. */
export function FamiliesSection() {
  return (
    <section
      id="families"
      className="relative overflow-hidden px-4 pb-10 pt-10 text-ivory"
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
        <Divider kind="rose" className="mx-auto mt-3 h-7 w-56" color="#C6A15B" />
      </Reveal>

      <div className="mt-6 space-y-7">
        <FamilyBlock family={groomFamily} />
        <FamilyBlock family={brideFamily} />
      </div>

      <Reveal className="relative z-[3] mt-8 text-center">
        <Divider kind="lotus" className="mx-auto mb-2 h-6 w-44" color="#C6A15B" />
        <p className="mx-auto max-w-[19rem] font-display text-lg italic leading-relaxed text-ivory/95">{familiesCopy.blessing}</p>
      </Reveal>
      <TransitionEdge color="#F8F0E4" kind="rose" accent="#C6A15B" />
    </section>
  );
}
