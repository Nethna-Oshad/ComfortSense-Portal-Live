import { Reveal } from "./reveal";

export function Section({
  id,
  label,
  title,
  subtitle,
  band = false,
  children,
}: {
  id: string;
  label?: string;
  title: string;
  subtitle?: string;
  band?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={band ? "band" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <Reveal>
          {label && (
            <p className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-secondary">
              <span className="h-[2px] w-7 rounded-full bg-accent" />
              {label}
            </p>
          )}
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {subtitle}
            </p>
          )}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}