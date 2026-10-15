import { CtaBand, ProjectCard, ServiceCard } from "@/components/sections";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const { home } = dict;

  return (
    <>
      {/* Hero */}
      <section className="dot-grid relative overflow-hidden border-b border-line">
        <div
          className="animate-float absolute -end-20 -top-16 size-56 rounded-full bg-accent opacity-35 blur-[2px] sm:top-16 sm:size-96 lg:end-10 lg:opacity-90"
          aria-hidden
        />
        <div className="absolute -end-10 top-10 size-[32rem] rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <Container className="relative py-24 sm:py-36">
          <Eyebrow>{home.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-7xl">
            {home.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted text-pretty sm:text-xl">{home.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`/${locale}/contact`}>{home.primaryCta}</ButtonLink>
            <ButtonLink href={`/${locale}/work`} variant="secondary">
              {home.secondaryCta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-b border-line">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat) => (
            <div key={stat.label} className="border-line py-10 odd:border-e odd:pe-4 even:ps-4 lg:border-e lg:px-8 lg:first:ps-0 lg:last:border-e-0">
              <p className="text-4xl font-bold tracking-tight sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-muted">{stat.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Services */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title={home.servicesTitle}
            subtitle={home.servicesSubtitle}
            action={
              <ButtonLink href={`/${locale}/services`} variant="secondary">
                {dict.common.viewAll}
              </ButtonLink>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dict.services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Selected work */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <SectionHeading
            title={home.workTitle}
            subtitle={home.workSubtitle}
            action={
              <ButtonLink href={`/${locale}/work`} variant="secondary">
                {dict.common.viewAll}
              </ButtonLink>
            }
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dict.projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-24">
        <Container>
          <SectionHeading title={home.processTitle} />
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {home.process.map((step, i) => (
              <li key={step.title} className="relative border-t border-line pt-8">
                <span className="absolute -top-1.5 start-0 size-3 rounded-full bg-accent" aria-hidden />
                <p className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Testimonial */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <figure className="mx-auto max-w-4xl text-center">
            <span className="mx-auto block size-4 rounded-full bg-accent" aria-hidden />
            <blockquote className="mt-8 text-2xl leading-snug font-medium text-balance sm:text-4xl">
              <q>{home.testimonial.quote}</q>
            </blockquote>
            <figcaption className="mt-8">
              <p className="font-semibold">{home.testimonial.author}</p>
              <p className="text-muted">{home.testimonial.role}</p>
            </figcaption>
          </figure>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
