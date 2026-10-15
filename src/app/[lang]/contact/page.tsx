import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.contact, description: dict.contactPage.subtitle };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const page = dict.contactPage;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <aside className="space-y-10">
            <div>
              <h2 className="text-sm font-semibold text-muted">{page.bookLabel}</h2>
              <ButtonLink href={site.calendly} external className="mt-3">
                {page.bookCta}
              </ButtonLink>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-muted">{page.whatsappLabel}</h2>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-xl font-medium hover:text-accent-fg"
              >
                <span dir="ltr">{site.phone}</span>
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-muted">{page.followLabel}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.platforms.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent-fg"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <ContactForm
            locale={locale}
            t={page.form}
            services={dict.services.map(({ id, title }) => ({ id, title }))}
          />
        </Container>
      </section>
    </>
  );
}
