import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import { videos } from "@/lib/videos";
import { ArrowIcon, ButtonLink, Container } from "./ui";
import { VideoCard } from "./video-card";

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

export async function GccSection() {
  const { gcc } = await getDictionary();
  return (
    <section className="relative overflow-hidden border-y border-line bg-night py-24 text-cream dark:bg-surface">
      <div className="dot-grid absolute inset-0 opacity-50 [--dot:rgb(238_242_230/0.08)]" aria-hidden />
      <Container className="relative">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          {gcc.eyebrow}
        </p>
        <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">{gcc.title}</h2>
        <p className="mt-4 text-lg text-cream/70">{gcc.subtitle}</p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {gcc.countries.map((country) => (
            <li
              key={country}
              className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-sm font-medium"
            >
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              {country}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {gcc.points.map((point, i) => (
            <div key={point.title} className="bg-night p-7 dark:bg-surface">
              <span className="text-sm text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
              <p className="mt-3 text-cream/70">{point.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Grid of Noqta shorts. Pass `limit` to show only the latest few. */
export async function VideoGrid({ limit }: { limit?: number }) {
  const locale = await getLocale();
  const { workPage } = await getDictionary();
  const list = limit ? videos.slice(0, limit) : videos;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {list.map((v) => (
        <VideoCard
          key={v.id}
          id={v.id}
          title={v.title[locale]}
          subtitle={v.subtitle[locale]}
          tag={workPage.topics[v.topic]}
          playLabel={workPage.play}
          youtubeLabel={workPage.watchOnYoutube}
        />
      ))}
    </div>
  );
}
