import type { Metadata } from "next";
import { CtaBand, ProjectCard } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { getDictionary } from "@/i18n/get-dictionary";
import { WorkFilter } from "./work-filter";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.work, description: dict.workPage.subtitle };
}

export default async function WorkPage() {
  const dict = await getDictionary();
  const page = dict.workPage;
  const categories = [...new Set(dict.projects.map((p) => p.category))];

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} />
      <section className="py-16 sm:py-24">
        <Container>
          <WorkFilter
            allLabel={page.all}
            categories={categories}
            items={dict.projects.map((project) => ({
              category: project.category,
              node: <ProjectCard key={project.id} project={project} />,
            }))}
          />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
