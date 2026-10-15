import type { Metadata } from "next";
import { CtaBand } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.services, description: dict.servicesPage.subtitle };
}

export default async function ServicesPage() {
  const dict = await getDictionary();
  const page = dict.servicesPage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} />

      <section className="py-12 sm:py-20">
        <Container>
          {dict.services.map((service, i) => (
            <article
              key={service.id}
              id={service.id}
              className="grid scroll-mt-24 gap-8 border-b border-line py-12 last:border-b-0 lg:grid-cols-[1fr_1.4fr_1fr]"
            >
              <div className="flex items-start gap-4">
                <span className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{service.title}</h2>
              </div>
              <p className="text-lg text-muted">{service.description}</p>
              <div>
                <h3 className="text-sm font-semibold text-accent-fg">{page.deliverablesLabel}</h3>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <h2 className="mb-12 text-3xl font-bold tracking-tight sm:text-4xl">{dict.home.processTitle}</h2>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {dict.home.process.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-surface p-7">
                <p className="text-sm text-accent-fg tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
