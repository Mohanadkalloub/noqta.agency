"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { ButtonLink, Container, Logo } from "./ui";

type Props = { locale: Locale; nav: Dictionary["nav"] };

export function Header({ locale, nav }: Props) {
  const pathname = usePathname();
  // Remember which path the menu was opened on, so it closes itself after navigating
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const links = [
    { href: `/${locale}/services`, label: nav.services },
    { href: `/${locale}/work`, label: nav.work },
    { href: `/${locale}/channel`, label: nav.channel },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  const otherLocale = locales.find((l) => l !== locale)!;
  const switchHref = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${otherLocale}`);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-lg">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href={`/${locale}`} aria-label={nav.home}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors hover:text-paper ${isActive(link.href) ? "text-paper" : "text-muted"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle label={nav.theme} />
          <LanguageLink href={switchHref} locale={otherLocale} />
          <ButtonLink href={site.calendly} external className="px-5 py-2.5">
            {nav.cta}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle label={nav.theme} />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <svg
              viewBox="0 0 20 20"
              className="size-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden
            >
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-3 text-lg ${isActive(link.href) ? "bg-surface text-paper" : "text-muted"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center justify-between gap-4">
              <LanguageLink href={switchHref} locale={otherLocale} />
              <ButtonLink href={site.calendly} external>{nav.cta}</ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

function LanguageLink({ href, locale }: { href: string; locale: Locale }) {
  return (
    <Link
      href={href}
      hrefLang={locale}
      lang={locale}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
      }}
      className="rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-paper hover:text-paper"
    >
      {localeNames[locale]}
    </Link>
  );
}
