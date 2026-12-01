"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { BrandLogo } from "./brand-logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Domain", href: "#domain" },
  { label: "Tools", href: "#tools" },
  { label: "Milestones", href: "#milestones" },
  { label: "Documents", href: "#documents" },
  { label: "Slides", href: "#presentations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...links.map((l) => l.href.slice(1)), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-bg/90 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#03045e] via-[#0077b6] to-[#00b4d8]"
      />

      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="transition hover:opacity-90">
          <BrandLogo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    isActive ? "text-secondary" : "text-muted hover:text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-secondary/12"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-[#03045e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0077b6] dark:bg-[#0077b6] dark:hover:bg-[#00b4d8] dark:hover:text-[#010214] lg:inline-flex"
          >
            Contact
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-primary transition hover:border-secondary lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-b border-border bg-surface/95 px-5 pb-5 pt-2 backdrop-blur-xl lg:hidden"
          >
            <div className="grid gap-1">
              {[...links, { label: "Contact Us", href: "#contact" }].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active === l.href.slice(1)
                      ? "bg-secondary/12 text-secondary"
                      : "text-text hover:bg-band"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}