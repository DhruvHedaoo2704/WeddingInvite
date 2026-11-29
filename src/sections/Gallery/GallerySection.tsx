import { Divider } from "@/components/Decor/Dividers";
import { Reveal } from "@/components/ui/Reveal";

/** SECTION 09 — Wedding gallery. */
export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden px-4 py-8 text-center text-ivory"
      style={{ background: "linear-gradient(180deg, #4A1424 0%, #681C2D 50%, #3F0E1B 100%)" }}
      aria-labelledby="gallery-title"
    >
      <Reveal className="relative z-[3]">
        <h2 id="gallery-title" className="font-display text-[1.6rem] italic leading-tight">
          Wedding Gallery
        </h2>
        <Divider kind="lotus" className="mx-auto mt-1 h-5 w-40" color="#C6A15B" />
        <p className="mt-1 font-body text-[0.82rem] text-ivory/70">Photos coming soon</p>
      </Reveal>
    </section>
  );
}
