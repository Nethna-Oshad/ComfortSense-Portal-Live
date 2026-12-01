"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, X, ZoomIn } from "lucide-react";
import { Reveal } from "./reveal";
import { SafeImage } from "./safe-image";
import type { TeamMember } from "@/data/content";

export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((t, i) => (
          <Reveal key={t.email} delay={i * 0.05}>
            <div className="card flex h-full flex-col p-6">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelected(t)}
                  aria-label={`View ${t.name}'s photo`}
                  className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-secondary/40 transition hover:border-secondary focus:outline-none focus:ring-4 focus:ring-secondary/20"
                >
                  <SafeImage src={t.photo} alt={t.name} fallback={t.name.charAt(0)} />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#03045e]/55 text-white opacity-0 transition group-hover:opacity-100">
                    <ZoomIn size={18} />
                  </span>
                </button>
                <div>
                  <span className="inline-block rounded-full bg-secondary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-secondary">
                    {t.role}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-primary">{t.name}</h3>
                </div>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{t.bio}</p>

              <a
                href={`mailto:${t.email}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition hover:text-primary"
              >
                <Mail size={14} />
                <span className="truncate">{t.email}</span>
                <ArrowUpRight size={14} className="shrink-0" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      {/* MEMBER PHOTO & PROFILE POPUP */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#010214]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#03045e]/85 text-white transition hover:bg-[#0077b6]"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-square w-full bg-band">
                <SafeImage
                  src={selected.photo}
                  alt={selected.name}
                  fallback={selected.name.charAt(0)}
                  sizes="(max-width: 640px) 100vw, 450px"
                />
              </div>

              <div className="p-6">
                <span className="inline-block rounded-full bg-secondary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-secondary">
                  {selected.role}
                </span>
                <h3 className="mt-2.5 text-xl font-bold text-primary">{selected.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{selected.bio}</p>
                <a
                  href={`mailto:${selected.email}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#03045e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0077b6]"
                >
                  <Mail size={15} />
                  {selected.email}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}