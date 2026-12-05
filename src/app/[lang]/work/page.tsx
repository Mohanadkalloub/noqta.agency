import type { Metadata } from "next";
import { VideoGrid } from "@/components/sections";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.work, description: dict.workPage.subtitle };
}

export default async function WorkPage() {
  const dict = await getDictionary();
  const page = dict.workPage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} />

      <section className="py-24">
        <Container>
          <VideoGrid />
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-14 text-night sm:px-16">
            <div className="absolute -end-20 -top-20 size-72 rounded-full bg-night/10" aria-hidden />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{page.ctaTitle}</h2>
                <p className="mt-4 text-lg text-night/75">{page.ctaText}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={site.calendly} external variant="inverse">
                  {page.ctaButton}
                </ButtonLink>
                <ButtonLink href={site.whatsapp} external variant="outline-night">
                  {dict.cta.whatsapp}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
