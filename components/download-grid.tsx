import { Clock, Download, ExternalLink, FileText, Presentation, UserCheck } from "lucide-react";
import { Reveal } from "./reveal";
import type { DownloadItem } from "@/data/content";

export function DownloadGrid({
  items,
  icon,
}: {
  items: DownloadItem[];
  icon: "doc" | "slide" | "proposal";
}) {
  const Icon = icon === "slide" ? Presentation : icon === "proposal" ? UserCheck : FileText;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((d, i) => (
        <Reveal key={d.title} delay={i * 0.05}>
          <div
            className={`card flex h-full flex-col p-6 ${
              !d.available ? "border-dashed opacity-85" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  d.available
                    ? "bg-secondary/12 text-secondary"
                    : "bg-band text-muted"
                }`}
              >
                <Icon size={22} />
              </span>

              {d.tag ? (
                <span className="rounded-full border border-border bg-band px-2.5 py-1 font-mono text-[11px] font-semibold text-secondary">
                  {d.tag}
                </span>
              ) : (
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    d.available
                      ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                      : "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {d.available ? "PDF Ready" : "To Be Uploaded"}
                </span>
              )}
            </div>

            <h3 className="mt-5 text-lg font-bold text-primary">{d.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{d.desc}</p>

            {d.available ? (
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <a
                  href={d.href}
                  download={d.fileName}
                  className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#03045e] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0077b6] dark:bg-[#00b4d8] dark:text-[#03045e] dark:hover:bg-[#90e0ef]"
                >
                  <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
                  Download
                </a>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${d.title} in browser`}
                  title="Open PDF in new tab"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-band text-primary transition hover:border-secondary hover:text-secondary"
                >
                  <ExternalLink size={15} />
                </a>
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 font-mono text-xs text-muted">
                <Clock size={14} className="text-secondary" />
                <span>Space reserved for upload</span>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}