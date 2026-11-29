import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/hooks/useParallax";

const vows = ["Food", "Might", "Wealth", "Joy", "Family", "Health", "Bond"];

/** The seven pheras (Saptapadi) — lit one after another with GSAP ScrollTrigger. */
export function SaptapadiRow() {
  const row = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-phera]"));
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(items, { opacity: 0.35, scale: 0.86 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
      items.forEach((item, i) => {
        tl.to(item, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, i * 0.45);
        tl.to(item.querySelector("[data-lamp]"), { backgroundColor: "#FFE9A8", color: "#3F0E1B", boxShadow: "0 0 18px 4px rgba(255,214,120,0.85)", duration: 0.5 }, i * 0.45);
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      items.forEach((item) => {
        const lamp = item.querySelector<HTMLElement>("[data-lamp]");
        if (lamp) {
          lamp.style.backgroundColor = "#FFE9A8";
          lamp.style.color = "#3F0E1B";
          lamp.style.boxShadow = "0 0 14px 3px rgba(255,214,120,0.8)";
        }
      });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <div className="relative z-[3] mt-8 text-center">
      <p className="font-cinzel text-[10px] tracking-[0.36em] text-gold-light">THE SEVEN PHERAS · <span lang="hi" className="font-deva tracking-normal">सप्तपदी</span></p>
      <ol ref={row} className="mx-auto mt-4 grid max-w-[22rem] grid-cols-7 gap-1.5" aria-label="The seven sacred vows">
        {vows.map((v, i) => (
          <li key={v} data-phera className="flex flex-col items-center gap-1.5">
            <span
              data-lamp
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gold font-cinzel text-sm font-semibold min-[360px]:h-9 min-[360px]:w-9"
              style={{ backgroundColor: "rgba(232,211,160,0.28)", color: "#F8F0E4" }}
            >
              {i + 1}
            </span>
            <span className="font-body text-[0.56rem] leading-tight tracking-wide text-ivory/80 [overflow-wrap:normal]">{v}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
