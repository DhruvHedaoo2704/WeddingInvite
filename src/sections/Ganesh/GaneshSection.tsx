import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { ArrowDown } from "lucide-react";
import ganeshaImg from "@/assets/ganesha.webp";
import { ArchFrame } from "@/components/Decor/ArchFrame";
import { Diya, Lotus } from "@/components/Decor/Flora";
import { Divider } from "@/components/Decor/Dividers";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { SceneSvg } from "@/components/Decor/SceneSvg";
import { GaneshTypewriter } from "@/components/GaneshTypewriter/GaneshTypewriter";
import { Reveal } from "@/components/ui/Reveal";
import { blessings } from "@/data/wedding";
import { useParallax } from "@/hooks/useParallax";
import { scrollToId } from "@/lib/utils";

/** SECTION 02 — Ganesh Vandana: illustrated Ganesha + typewriter Shloka. */
export function GaneshSection({ active }: { active: boolean }) {
  const [typed, setTyped] = useState(false);
  const { ref: typeRef, inView } = useInView({ threshold: 0.6, triggerOnce: true });
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  useParallax(imgRef, sectionRef, -36);

  return (
    <section
      id="ganesh"
      ref={sectionRef}
      className="relative overflow-hidden px-5 pb-24 pt-20 text-center text-ivory"
      style={{ background: "linear-gradient(180deg, #2F0A14 0%, #4A1424 35%, #681C2D 75%, #4A1424 100%)" }}
      aria-labelledby="ganesh-title"
    >
      <FloatingParticles kind="petal" colors={["#F4B6C6", "#F9D4DC", "#E9A0B4"]} count={9} seed={11} />
      <FloatingParticles kind="gold" mode="rise" count={10} seed={5} />

      <Reveal>
        <h2 id="ganesh-title" className="font-deva text-[1.65rem] font-semibold leading-[1.8] text-gold-grad min-[380px]:text-[1.9rem]">
          {blessings.invocation}
        </h2>
        <p className="font-cinzel text-[10px] tracking-[0.4em] text-gold-light/80">GANESH VANDANA</p>
        <Divider kind="lotus" className="mx-auto mt-3 h-7 w-56" color="#C6A15B" />
      </Reveal>

      <div className="relative mt-8">
        <ArchFrame aspect="3 / 4" label="Hand-painted illustration of Lord Ganesha seated beside a vintage typewriter, surrounded by lotus flowers and glowing diyas">
          <div className="absolute inset-0 overflow-hidden">
            <motion.img
              ref={imgRef}
              src={ganeshaImg}
              alt=""
              width={640}
              height={1280}
              decoding="async"
              className="absolute left-0 top-[-6%] h-[112%] w-full object-cover"
              style={{ objectPosition: "50% 64%" }}
              initial={{ scale: 1.14 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 6, ease: "easeOut" }}
            />
            <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 60px rgba(60,10,20,0.45)" }} />
          </div>
        </ArchFrame>

        {/* flickering diyas + lotus at the base of the arch */}
        <SceneSvg viewBox="0 0 340 70" className="relative -mt-9 block w-full max-w-[340px] mx-auto">
          <Lotus x={52} y={64} s={0.5} />
          <Diya x={110} y={58} s={0.9} />
          <Diya x={170} y={62} s={1.1} />
          <Diya x={230} y={58} s={0.9} />
          <Lotus x={288} y={64} s={0.5} c1="#F9C7D3" />
        </SceneSvg>
      </div>

      <div ref={typeRef} className="mt-6">
        <GaneshTypewriter lines={blessings.shloka} active={active && inView} onDone={() => setTyped(true)} />
      </div>

      <div className="mt-12 min-h-[11rem]">
        <motion.div
          initial={false}
          animate={{ opacity: typed ? 1 : 0, y: typed ? 0 : 16 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          aria-hidden={!typed}
        >
          <p className="mx-auto max-w-[19rem] font-display text-lg italic leading-relaxed text-ivory/95">{blessings.blessing}</p>
          <button
            type="button"
            className="btn-gold mt-8"
            tabIndex={typed ? 0 : -1}
            onClick={() => scrollToId("announcement")}
          >
            Begin the Celebration <ArrowDown size={16} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
