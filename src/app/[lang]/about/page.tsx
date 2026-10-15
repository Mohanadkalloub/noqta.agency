import type { Metadata } from "next";
import { CtaBand, GccSection, TopicCard } from "@/components/sections";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.about, description: dict.aboutPage.story[0] };
}

export default async function AboutPage() {
  const dict = await getDictionary();
  const page = dict.aboutPage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} />

      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-sm" aria-hidden>
            <div className="dot-grid absolute inset-0 rounded-full border border-line" />
            <div className="animate-float absolute inset-[30%] rounded-full bg-accent shadow-[0_0_120px_rgb(198_241_53/0.45)]" />
          </div>
          <div className="space-y-6 text-xl leading-relaxed text-muted">
            {page.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <SectionHeading title={dict.home.topicsTitle} subtitle={dict.home.topicsSubtitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {dict.topics.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <GccSection />

      <section className="py-24">
        <Container>
          <SectionHeading title={page.valuesTitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-line bg-surface p-7">
                <span className="block size-2.5 rounded-full bg-accent" aria-hidden />
                <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>
                <p className="mt-3 text-muted">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
