import { getDictionary } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import { ArrowIcon, ButtonLink, Container } from "./ui";

type Service = Dictionary["services"][number];
type Topic = Dictionary["topics"][number];

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent">
      <span className="text-sm font-medium text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
      <p className="mt-3 text-muted">{service.short}</p>
      <span className="absolute end-7 top-7 size-2 rounded-full bg-line transition-colors group-hover:bg-accent" aria-hidden />
    </article>
  );
}

export function TopicCard({ topic, index }: { topic: Topic; index: number }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-line bg-surface p-8">
      <span
        className="absolute -end-5 -top-5 flex size-20 items-end justify-start rounded-full bg-accent pb-5 ps-6 text-lg font-bold text-night tabular-nums"
        aria-hidden
      >
        {index + 1}
      </span>
      <h3 className="mt-10 text-2xl font-bold">{topic.title}</h3>
      <p className="mt-3 text-muted">{topic.text}</p>
    </article>
  );
}

export function PlatformLinks({ followLabel }: { followLabel: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {site.platforms.map((p) => (
        <li key={p.id}>
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent"
          >
            <span className="flex items-center justify-between">
              <span className="text-lg font-semibold">{p.label}</span>
              <span className="size-2.5 rounded-full bg-accent" aria-hidden />
            </span>
            <span>
              <span dir="ltr" className="block text-muted">
                {p.handle}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg">
                {followLabel}
                <ArrowIcon className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export async function CtaBand() {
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
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.calendly} external variant="inverse">
                {cta.button}
              </ButtonLink>
              <ButtonLink href={site.whatsapp} external variant="outline-night">
                {cta.whatsapp}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
