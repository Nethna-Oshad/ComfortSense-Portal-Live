import { Download, FileText, Presentation } from "lucide-react";
import { Reveal } from "./reveal";

export function DownloadGrid({
  items,
  icon,
}: {
  items: { title: string; desc: string; href: string }[];
  icon: "doc" | "slide";
}) {
  const Icon = icon === "doc" ? FileText : Presentation;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((d, i) => (
        <Reveal key={d.title} delay={i * 0.06}>
          <div className="card flex h-full flex-col p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-lg font-bold text-primary">{d.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{d.desc}</p>
            <a
              href={d.href}
              download
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition hover:text-primary"
            >
              <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
              Download PDF
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}