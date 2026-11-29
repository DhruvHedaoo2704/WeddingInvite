import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { galleryCategories, galleryItems, type GalleryCategoryId } from "@/data/gallery";
import { cn } from "@/utils/cn";

/** Category tabs + responsive masonry grid + swipeable full-screen lightbox. */
export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategoryId>("moments");
  const [index, setIndex] = useState(-1);
  const items = useMemo(() => galleryItems.filter((g) => g.category === category), [category]);
  const slides = useMemo(() => items.map((i) => ({ src: i.src, alt: i.alt, width: i.width, height: i.height })), [items]);

  return (
    <div>
      <div className="-mx-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none]">
        <div role="tablist" aria-label="Gallery categories" className="mx-auto flex w-max gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={category === c.id}
              aria-controls="gallery-panel"
              onClick={() => setCategory(c.id)}
              className={cn(
                "min-h-11 whitespace-nowrap rounded-full border px-4 font-cinzel text-[0.74rem] font-semibold tracking-[0.1em] transition",
                category === c.id ? "border-gold bg-gold text-maroon-deep shadow-md" : "border-gold/60 text-gold-light"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div id="gallery-panel" role="tabpanel" className="mt-6">
        <AnimatePresence mode="wait">
          <motion.ul
            key={category}
            className="columns-2 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                className="mb-3 break-inside-avoid"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Open photo ${i + 1} of ${items.length}: ${item.alt}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-gold/50 shadow-lg"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition duration-500 group-hover:scale-105"
                    style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  />
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center font-body text-xs text-ivory/60">Tap a photo to view full screen · swipe to browse</p>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Fullscreen, Zoom, Counter]}
        animation={{ swipe: 320, fade: 280 }}
        carousel={{ finite: false, padding: 8 }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { backgroundColor: "rgba(26,6,12,0.95)" } }}
        on={{ view: ({ index: i }) => setIndex(i) }}
      />
    </div>
  );
}
