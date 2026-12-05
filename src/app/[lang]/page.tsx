import { CtaBand, GccSection, PlatformLinks, ServiceCard, TopicCard, VideoGrid } from "@/components/sections";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const { home } = dict;

  return (
    <>
      {/* Hero */}
      <section className="dot-grid relative overflow-hidden border-b border-line">
        <div
          className="animate-float absolute -end-20 -top-16 size-56 rounded-full bg-accent opacity-40 sm:top-20 sm:size-80 lg:end-16 lg:opacity-100"
          aria-hidden
        />
        <div className="absolute -end-10 top-10 size-[32rem] rounded-full bg-accent/15 blur-3xl" aria-hidden />
        <Container className="relative py-24 sm:py-36">
          <Eyebrow>{home.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.08] font-bold tracking-tight text-balance sm:text-7xl">
            {home.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted text-pretty sm:text-xl">{home.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={site.calendly} external>
              {home.primaryCta}
            </ButtonLink>
            <ButtonLink href={`/${locale}/channel`} variant="secondary">
              {home.secondaryCta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Latest videos */}
      <section className="py-24">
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
          <VideoGrid limit={4} />
        </Container>
      </section>

      {/* What we expose */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <SectionHeading title={home.topicsTitle} subtitle={home.topicsSubtitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {dict.topics.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <GccSection />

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

      {/* Promise */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{home.promiseTitle}</h2>
            <p className="mt-4 max-w-md text-lg text-muted">{home.promiseSubtitle}</p>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {home.promise.map((item) => (
              <li key={item} className="flex items-center gap-4 px-6 py-5 text-lg font-medium">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-night" aria-hidden>
                  <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l8 8M14 6l-8 8" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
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

      {/* Channel */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <SectionHeading
            title={home.channelTitle}
            subtitle={home.channelSubtitle}
            action={
              <ButtonLink href={`/${locale}/channel`} variant="secondary">
                {home.secondaryCta}
              </ButtonLink>
            }
          />
          <PlatformLinks followLabel={dict.common.follow} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
