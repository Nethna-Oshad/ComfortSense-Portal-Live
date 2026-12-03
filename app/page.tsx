import { Clock, FolderKanban, Mail, MapPin, Phone, Users } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { DownloadGrid } from "@/components/download-grid";
import { GalleryGrid } from "@/components/gallery-grid";
import { TeamGrid } from "@/components/team-grid";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import {
  site,
  domain,
  tools,
  milestones,
  individualProposals,
  documents,
  presentations,
  gallery,
  team,
  type Status,
} from "@/data/content";

const statusStyle: Record<Status, string> = {
  Completed: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25",
  "In progress": "bg-[#00b4d8]/15 text-[#0077b6] dark:text-[#90e0ef] border border-[#00b4d8]/30",
  Pending: "bg-slate-500/10 text-muted border border-border",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* DOMAIN */}
        <Section
          id="domain"
          band
          label="01 Domain"
          title="Project Scope"
          subtitle="Research background, identified gap, problem statement, objectives, and methodology."
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {domain.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <div className="card h-full p-6">
                  <span className="font-mono text-sm font-bold text-secondary">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold text-primary">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* TOOLS */}
        <Section
          id="tools"
          label="02 Technology"
          title="Tools and Frameworks"
          subtitle="Edge sensing hardware, machine learning pipelines, cloud backend, and user applications."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {tools.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.05}>
                <div className="card h-full p-6">
                  <h3 className="text-lg font-bold text-primary">{g.group}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-band px-3.5 py-1.5 text-xs font-semibold text-secondary transition hover:border-secondary hover:bg-secondary hover:text-white dark:hover:text-[#03045e]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* MILESTONES */}
        <Section
          id="milestones"
          band
          label="03 Milestones"
          title="Assessments and Progress"
          subtitle="Key project evaluations, timelines, mark allocations, and current completion status."
        >
          <div className="timeline space-y-5 pl-7">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.06}>
                <div className="relative">
                  <span
                    className={`absolute -left-[37px] top-7 h-4 w-4 rounded-full ring-4 ring-band ${
                      m.status === "Completed"
                        ? "bg-emerald-500"
                        : m.status === "In progress"
                          ? "bg-[#00b4d8]"
                          : "bg-border"
                    }`}
                  />
                  <div className="card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-bold text-primary">{m.title}</h3>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${statusStyle[m.status]}`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{m.desc}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-xs">
                      <span className="inline-flex items-center gap-1.5 text-muted">
                        <Clock size={14} className="text-secondary" /> {m.date}
                      </span>
                      <span className="font-semibold text-secondary">{m.marks} marks</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* DOCUMENTS (INDIVIDUAL PROPOSALS + GROUP DELIVERABLES) */}
        <Section
          id="documents"
          label="04 Documents"
          title="Project Documents"
          subtitle="Individual member proposals, research paper, checklists, and finalized reports."
        >
          {/* Sub-group A: 4 Individual Member Proposals */}
          <div className="mb-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/12 text-secondary">
                  <Users size={17} />
                </span>
                <h3 className="text-xl font-bold text-primary">
                  Individual Project Proposals (4 Members)
                </h3>
              </div>
              <span className="font-mono text-xs text-muted">
                SLIIT Student IDs • Ready for Download
              </span>
            </div>
            <DownloadGrid items={individualProposals} icon="proposal" />
          </div>

          {/* Sub-group B: Group Research Documents & Reserved Upload Slots */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/12 text-secondary">
                  <FolderKanban size={17} />
                </span>
                <h3 className="text-xl font-bold text-primary">
                  Group Deliverables &amp; Research Paper
                </h3>
              </div>
              <span className="font-mono text-xs text-muted">
                Updated as milestones complete
              </span>
            </div>
            <DownloadGrid items={documents} icon="doc" />
          </div>
        </Section>

        {/* PRESENTATIONS */}
        <Section
          id="presentations"
          band
          label="05 Presentations"
          title="Assessment Slides"
          subtitle="Presentation decks delivered across each stage of the project."
        >
          <DownloadGrid items={presentations} icon="slide" />
        </Section>

        {/* GALLERY */}
        <Section
          id="gallery"
          label="06 Gallery"
          title="Project Photos"
          subtitle="Click any photo to view full screen."
        >
          <GalleryGrid items={gallery} />
        </Section>

        {/* TEAM */}
        <Section
          id="team"
          band
          label="07 Research Team"
          title="Meet the Team"
          subtitle="Click any member photo to view their full profile."
        >
          <TeamGrid members={team} />
        </Section>

        {/* CONTACT */}
        <Section
          id="contact"
          label="08 Contact"
          title="Get in Touch"
          subtitle="Reach out to the ComfortSense team regarding our research, hardware, or collaboration."
        >
          <div className="grid gap-8 lg:grid-cols-5">
            <Reveal className="space-y-4 lg:col-span-2">
              {[
                { icon: Mail, label: "Email", value: site.email },
                { icon: MapPin, label: "University", value: site.address },
                { icon: Phone, label: "Phone", value: site.phone },
              ].map((c) => (
                <div key={c.label} className="card flex items-start gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <c.icon size={20} />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                      {c.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-primary">{c.value}</p>
                  </div>
                </div>
              ))}
            </Reveal>
            <Reveal className="lg:col-span-3" delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}