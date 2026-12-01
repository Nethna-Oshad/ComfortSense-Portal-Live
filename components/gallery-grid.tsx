"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Reveal } from "./reveal";
import { SafeImage } from "./safe-image";

export function GalleryGrid({ items }: { items: { src: string; caption: string }[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") setSelected((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === "ArrowLeft")
        setSelected((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, items.length]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g, i) => (
          <Reveal key={g.src} delay={i * 0.05}>
            <button
              type="button"
              onClick={() => setSelected(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface text-left transition duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-lg hover:shadow-secondary/20"
            >
              <SafeImage
                src={g.src}
                alt={g.caption}
                className="transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#03045e]/80 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                <ZoomIn size={16} />
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03045e]/90 via-[#03045e]/50 to-transparent px-4 pb-3.5 pt-8">
                <p className="text-sm font-medium text-white">{g.caption}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* FULL-SCREEN GALLERY POPUP */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#010214]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#03045e]/85 text-white transition hover:bg-[#0077b6]"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[16/10] w-full bg-band">
                <SafeImage
                  src={items[selected].src}
                  alt={items[selected].caption}
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain bg-[#010214]"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
                <div>
                  <p className="font-heading text-base font-semibold text-primary">
                    {items[selected].caption}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    Photo {selected + 1} of {items.length}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setSelected((selected - 1 + items.length) % items.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition hover:border-secondary hover:text-secondary"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setSelected((selected + 1) % items.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition hover:border-secondary hover:text-secondary"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}