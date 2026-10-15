import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";
import { Container, Logo } from "./ui";

export async function Footer() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const links = [
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/work`, label: dict.nav.work },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-muted">{dict.footer.tagline}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{dict.footer.explore}</h3>
          <ul className="mt-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition-colors hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{dict.footer.getInTouch}</h3>
          <ul className="mt-4 space-y-3 text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
                {site.email}
              </a>
            </li>
            <li dir="ltr" className="text-start">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-paper">
                {site.phone}
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-4 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-sm text-muted">
        © {await currentYear()} {site.name}. {dict.footer.rights}
      </Container>
    </footer>
  );
}

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}
