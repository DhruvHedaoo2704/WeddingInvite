import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/** Compact developer showcase displayed after the wedding invitation. */
export function DeveloperShowcaseSection() {
  return (
    <section
      aria-labelledby="developer-showcase-title"
      className="relative overflow-hidden border-t border-gold/35 px-5 py-9 text-center text-ivory"
      style={{ background: "radial-gradient(ellipse at 50% 0%, #681C2D 0%, #3F0E1B 48%, #1C0710 100%)" }}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-[28rem]">
        <p className="font-cinzel text-[9px] tracking-[0.34em] text-gold-light/80">MADE JUST FOR YOUR CELEBRATION</p>
        <h2 id="developer-showcase-title" className="mt-2 font-display text-[1.65rem] italic leading-tight text-gold-light min-[380px]:text-[1.85rem]">
          Loved This Wedding Website? Want a Website Like This?
        </h2>
        <div className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
        <p className="mx-auto mt-3 max-w-[25rem] font-body text-sm leading-relaxed text-ivory/75">
          Get your own beautiful wedding website with custom designs, animations, photo galleries and event details.
        </p>
        <p className="mt-4 font-cinzel text-xl tracking-wide text-ivory">Created by Dhruv Hedaoo</p>
        <p className="mt-1 font-body text-xs text-ivory/65">Website Designer &amp; Developer</p>
        <a
          className="mx-auto mt-4 flex w-fit max-w-full items-center gap-3 rounded-2xl border border-gold/35 bg-white/[0.06] px-4 py-3 text-left shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition hover:border-gold/60 hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
          href="tel:9399239147"
          aria-label="Call Dhruv Hedaoo at 9399239147"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light">
            <Phone size={17} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block font-cinzel text-[9px] tracking-[0.2em] text-ivory/60">CALL</span>
            <span className="mt-0.5 block whitespace-nowrap font-body text-sm font-semibold tracking-wide text-gold-light">
              9399239147
            </span>
          </span>
        </a>

        <div className="relative mx-auto mt-5 w-full max-w-[19rem]">
          <div className="pointer-events-none absolute -inset-1 rounded-full bg-gold/30 blur-md" aria-hidden="true" />
          <a
            className="relative mx-auto inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full border border-[#F8E2A8] bg-gradient-to-r from-[#F8E2A8] via-gold-light to-[#E8BC68] px-5 font-cinzel text-[0.8rem] font-bold tracking-wide text-maroon-deep shadow-[0_8px_28px_rgba(198,161,91,0.42),inset_0_1px_0_rgba(255,255,255,0.65)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(198,161,91,0.58),inset_0_1px_0_rgba(255,255,255,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
            href="https://wa.me/919399239147"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F7A51] text-white shadow-inner">
              <MessageCircle size={17} aria-hidden="true" />
            </span>
            Contact Me on WhatsApp
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
