import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink, Container } from "./ui";

type Service = Dictionary["services"][number];
type Project = Dictionary["projects"][number];

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/60">
      <span className="text-sm font-medium text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
      <p className="mt-3 text-muted">{service.short}</p>
      <span className="absolute end-7 top-7 size-2 rounded-full bg-line transition-colors group-hover:bg-accent" aria-hidden />
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="dot-grid absolute inset-0 opacity-60" aria-hidden />
        <span
          className="absolute inset-0 m-auto size-24 rounded-full bg-white/90 shadow-2xl transition-transform duration-500 group-hover:scale-125"
          aria-hidden
        />
        <span className="absolute start-4 top-4 rounded-full bg-night/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-muted">{project.summary}</p>
        <p className="mt-5 text-sm font-semibold text-accent">{project.result}</p>
      </div>
    </article>
  );
}

export async function CtaBand() {
  const locale = await getLocale();
  const { cta } = await getDictionary();
  return (
    <section className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-night sm:px-16">
          <div className="absolute -end-20 -top-20 size-72 rounded-full bg-night/10" aria-hidden />
          <div className="absolute -bottom-24 end-40 size-48 rounded-full bg-night/10" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">{cta.title}</h2>
            <p className="mt-4 text-lg text-night/75">{cta.text}</p>
            <ButtonLink href={`/${locale}/contact`} variant="inverse" className="mt-8">
              {cta.button}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
