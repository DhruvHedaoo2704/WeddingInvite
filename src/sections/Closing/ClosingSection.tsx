import { ArrowUp } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { ShareButton, WhatsAppButton } from "@/components/Actions/Actions";
import { WeddingPhotoFrame } from "@/components/EventCard/WeddingPhotoFrame";
import { Divider } from "@/components/Decor/Dividers";
import { Lotus, Marigold, Rose } from "@/components/Decor/Flora";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { SceneSvg } from "@/components/Decor/SceneSvg";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { brideFamily, groomFamily } from "@/data/family";
import { closing, wedding } from "@/data/wedding";
import { weddingImages } from "@/data/weddingImages";
import { inviteUrl } from "@/lib/share";
import { formatFullDate } from "@/lib/utils";

/** Golden floral garland that blooms flower-by-flower. */
function GoldenBloom() {
  const flowers = Array.from({ length: 9 }).map((_, i) => ({ x: 20 + i * 40, i }));
  return (
    <SceneSvg viewBox="0 0 360 120" className="relative z-[3] mx-auto mt-12 block w-full max-w-[420px]" threshold={0.4}>
      <path d="M0,70 Q90,30 180,70 T360,70" stroke="#C6A15B" strokeWidth="2" fill="none" pathLength={1} className="anim-draw" style={{ ["--dur" as string]: "2.4s" }} />
      {flowers.map(({ x, i }) => {
        const y = 70 + (i % 2 ? -22 : 14) * (i === 4 ? 0.5 : 1);
        return (
          <g key={i} className="anim-pop" style={{ ["--delay" as string]: `${0.6 + i * 0.25}s` }}>
            {i % 3 === 0 ? <Lotus x={x} y={y + 24} s={0.5} c1="#F4B6C6" /> : i % 3 === 1 ? <Marigold x={x} y={y} r={13} /> : <Rose x={x} y={y} r={11} c="#D8344F" />}
          </g>
        );
      })}
      {[40, 110, 180, 250, 320].map((x, i) => (
        <path key={x} d={`M${x},${22 + (i % 2) * 14} q0,-8 6,-8 q-6,0 -6,-8 q0,8 -6,8 q6,0 6,8z`} fill="#F4E3AE" className="anim-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
    </SceneSvg>
  );
}

/** SECTION 11 — Final invitation. */
export function ClosingSection() {
  return (
    <section
      id="closing"
      className="relative overflow-hidden px-6 pb-16 pt-20 text-center text-ivory"
      style={{ background: "linear-gradient(180deg, #3F0E1B 0%, #2A0A13 55%, #1C0710 100%)" }}
      aria-labelledby="closing-title"
    >
      <FloatingParticles kind="gold" mode="rise" count={16} seed={131} />
      <FloatingParticles kind="petal" count={8} seed={133} colors={["#F4B6C6", "#E8D3A0", "#F9D4DC"]} />

      <Reveal className="relative z-[3]">
        <p className="font-cinzel text-[11px] tracking-[0.36em] text-gold-light">{closing.eyebrow}</p>
        <Divider kind="mandala" className="mx-auto mt-3 h-7 w-56" color="#C6A15B" />
      </Reveal>

      <div className="relative z-[3] mt-8">
        <WeddingPhotoFrame photo={weddingImages.couple.final.src} label={weddingImages.couple.final.alt} />
      </div>

      <Reveal className="relative z-[3] mt-10">
        <h2 id="closing-title" className="sr-only">
          A journey of love begins
        </h2>
        <p className="mx-auto max-w-[20rem] font-display text-[1.12rem] italic leading-relaxed text-ivory/95">{closing.message}</p>
      </Reveal>

      <Stagger className="relative z-[3] mt-10" delay={0.05}>
        <StaggerItem>
          <p className="font-cinzel text-[1.65rem] font-semibold leading-tight tracking-wide text-gold-light min-[380px]:text-[1.9rem]">{wedding.groomName}</p>
        </StaggerItem>
        <StaggerItem>
          <p className="font-display text-4xl italic leading-none text-gold" aria-label="and">
            &amp;
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="font-cinzel text-[1.65rem] font-semibold leading-tight tracking-wide text-gold-light min-[380px]:text-[1.9rem]">{wedding.brideName}</p>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-4 font-body text-[0.95rem] text-ivory/90">
            <time dateTime={wedding.date}>{formatFullDate(wedding.date)}</time>
          </p>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-3 font-cinzel text-[10px] tracking-[0.3em] text-gold-light/80">WITH LOVE &amp; BLESSINGS FROM</p>
          <p className="mt-1.5 font-display text-[1.05rem] italic text-ivory/95">
            {groomFamily.surname} <span className="text-gold">&amp;</span> {brideFamily.surname} Families
          </p>
        </StaggerItem>
      </Stagger>

      <Reveal className="relative z-[3] mt-10 flex flex-col items-center gap-3">
        <ShareButton variant="gold" className="w-full max-w-[18rem]" />
        <WhatsAppButton variant="outline" className="w-full max-w-[18rem] text-gold-light" />
        <button type="button" className="btn-outline w-full max-w-[18rem] text-gold-light" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={16} aria-hidden="true" /> Back to Top
        </button>
      </Reveal>

      <Reveal className="relative z-[3] mt-12">
        <div className="mx-auto w-fit rounded-3xl border border-gold/70 bg-ivory p-4 shadow-2xl">
          <QRCodeSVG value={inviteUrl() || "https://example.com"} size={124} bgColor="#F8F0E4" fgColor="#681C2D" level="M" marginSize={0} title="QR code linking to this wedding invitation" />
        </div>
        <p className="mt-3 font-cinzel text-[10px] tracking-[0.3em] text-gold-light/80">SCAN TO SHARE THIS INVITATION</p>
      </Reveal>

      <GoldenBloom />

      <p className="relative z-[3] mt-6 font-display text-sm italic text-ivory/60">Made with love for {wedding.groomName} &amp; {wedding.brideName}</p>
    </section>
  );
}
