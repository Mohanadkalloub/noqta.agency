import type { Metadata } from "next";
import { PlatformLinks, TopicCard } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.channel, description: dict.channelPage.subtitle };
}

export default async function ChannelPage() {
  const dict = await getDictionary();
  const page = dict.channelPage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} />

      <section className="py-24">
        <Container>
          <SectionHeading title={page.topicsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {dict.topics.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <SectionHeading title={page.platformsTitle} />
          <PlatformLinks followLabel={dict.common.follow} />
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid gap-8 rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.collabTitle}</h2>
              <p className="mt-4 max-w-xl text-lg text-muted">{page.collabText}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={site.calendly} external>
                {page.collabCta}
              </ButtonLink>
              <ButtonLink href={site.whatsapp} external variant="secondary">
                {dict.cta.whatsapp}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
