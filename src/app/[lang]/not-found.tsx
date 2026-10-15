import { ButtonLink, Container } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const locale = await getLocale();
  const { notFound } = await getDictionary();

  return (
    <section className="dot-grid">
      <Container className="flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="flex items-center gap-3 text-7xl font-bold tracking-tight sm:text-9xl">
          4<span className="inline-block size-14 rounded-full bg-accent sm:size-24" aria-hidden />4
        </p>
        <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">{notFound.title}</h1>
        <p className="mt-4 text-lg text-muted">{notFound.text}</p>
        <ButtonLink href={`/${locale}`} className="mt-10">
          {notFound.back}
        </ButtonLink>
      </Container>
    </section>
  );
}
