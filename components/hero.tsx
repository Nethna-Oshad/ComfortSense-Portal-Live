"use client";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  Wind,
} from "lucide-react";
import { site } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const zones = [
  {
    rank: "#1",
    name: "Library Reading Room",
    detail: "Quiet • 460 ppm CO₂ • Dispersed",
    badge: "Best for Solo",
    status: "good",
  },
  {
    rank: "#2",
    name: "Study Zone B2",
    detail: "Ambient • 590 ppm CO₂ • Dispersed",
    badge: "Available",
    status: "good",
  },
  {
    rank: "#3",
    name: "Lecture Hall 401",
    detail: "CO₂ Rising • Threshold in 12 mins",
    badge: "Alert Sent",
    status: "warn",
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 md:pt-32"
    >
      {/* NEW SENSOR-WAVE & AMBIENT GLOW BACKGROUND (NO GRID) */}
      <div className="hero-waves pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -right-24 top-24 -z-10 h-[440px] w-[440px] rounded-full bg-[#00b4d8]/12 blur-3xl dark:bg-[#00b4d8]/15" />
      <div className="pointer-events-none absolute -left-24 bottom-12 -z-10 h-[360px] w-[360px] rounded-full bg-[#0077b6]/10 blur-3xl dark:bg-[#0077b6]/15" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1 }}
          className="lg:col-span-7"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-medium text-secondary shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            {site.tag}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">{site.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg font-semibold leading-snug text-primary sm:text-xl"
          >
            {site.tagline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted"
          >
            {site.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#domain"
              className="group inline-flex items-center gap-2 rounded-full bg-[#03045e] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#03045e]/20 transition hover:-translate-y-0.5 hover:bg-[#0077b6] dark:bg-[#00b4d8] dark:text-[#03045e] dark:hover:bg-[#90e0ef]"
            >
              Explore Research
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#documents"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-secondary hover:text-secondary"
            >
              View Documents
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {site.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border bg-surface/90 px-4 py-3.5 transition hover:border-secondary"
              >
                <p className="font-mono text-xl font-bold text-secondary">{s.value}</p>
                <p className="mt-0.5 text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — LIVE QUIET-ZONE RANKING & SENSOR STREAM CARD */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          <div className="animate-float-gentle relative rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-[#03045e]/10 dark:shadow-black/40 sm:p-7">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-secondary">
                  Student & Lecturer View
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-primary">
                  Live Quiet-Zone Ranking
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/12 px-3 py-1 font-mono text-xs font-semibold text-secondary">
                <Sparkles size={13} />
                AI Fusion
              </span>
            </div>

            {/* REPLACED SECTION: RANKED CAMPUS STUDY ZONES & CO2 ALERTS */}
            <div className="mt-4 space-y-2.5">
              {zones.map((z) => (
                <div
                  key={z.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-band px-3.5 py-3 transition hover:border-secondary"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                        z.status === "good"
                          ? "bg-secondary/15 text-secondary"
                          : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {z.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-primary">{z.name}</p>
                      <p className="truncate text-xs text-muted">{z.detail}</p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      z.status === "good"
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {z.status === "good" ? (
                      <CheckCircle2 size={12} />
                    ) : (
                      <AlertTriangle size={12} />
                    )}
                    {z.badge}
                  </span>
                </div>
              ))}
            </div>

            {/* 3 Edge Sensing Streams */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border bg-band p-3">
                <Wind size={16} className="text-secondary" />
                <p className="mt-2 font-mono text-sm font-bold text-primary">XGBoost</p>
                <p className="text-[11px] text-muted">SCD40 CO₂</p>
              </div>
              <div className="rounded-xl border border-border bg-band p-3">
                <Volume2 size={16} className="text-secondary" />
                <p className="mt-2 font-mono text-sm font-bold text-primary">Adaptive</p>
                <p className="text-[11px] text-muted">INMP441 Mic</p>
              </div>
              <div className="rounded-xl border border-border bg-band p-3">
                <Users size={16} className="text-secondary" />
                <p className="mt-2 font-mono text-sm font-bold text-primary">SHIA</p>
                <p className="text-[11px] text-muted">MLX90640 IR</p>
              </div>
            </div>

            {/* Privacy Badge */}
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-border bg-bg px-3.5 py-2.5 text-xs text-muted">
              <ShieldCheck size={16} className="shrink-0 text-secondary" />
              <span>
                <strong className="text-primary">Privacy-by-Design:</strong> Zero raw camera or audio data stored.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}