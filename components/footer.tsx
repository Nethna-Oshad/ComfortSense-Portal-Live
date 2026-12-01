import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { site } from "@/data/content";

const quickLinks = [
  { label: "Project Scope", href: "#domain" },
  { label: "Tools & Stack", href: "#tools" },
  { label: "Milestones", href: "#milestones" },
  { label: "Documents", href: "#documents" },
  { label: "Presentations", href: "#presentations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Research Team", href: "#team" },
];

export function Footer() {
  return (
    <footer className="bg-[#03045e] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <BrandLogo inverted />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#caf0f8]/80">
              {site.tagline}. Privacy-preserving edge sensing and predictive analytics for healthier
              academic spaces.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#90e0ef]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#caf0f8]/80">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-[#00b4d8]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#90e0ef]">
              University & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#caf0f8]/85">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#00b4d8]" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#00b4d8]" />
                <a href={`mailto:${site.email}`} className="transition hover:text-[#00b4d8]">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#00b4d8]" />
                <span>{site.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#caf0f8]/70 sm:flex-row">
          <p>© 2026 {site.name} Research Team — SLIIT. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 font-medium text-white transition hover:border-[#00b4d8] hover:bg-[#00b4d8] hover:text-[#03045e]"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}