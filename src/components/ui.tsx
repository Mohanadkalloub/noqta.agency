import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/**
 * The نُقطة wordmark from the brand logo, used as a mask so it takes the current text
 * color in light and dark mode. The lime dot sits to its left, as in the original.
 * Size it with font-size: the wordmark is 1em tall.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex items-start text-[34px] ${className}`}>
      <span className="me-[0.12em] mt-[0.58em] size-[0.37em] shrink-0 rounded-full bg-accent" aria-hidden />
      <span
        className="block h-[1em] w-[1.94em] bg-paper"
        style={{ mask: "url(/brand/noqta-wordmark.png) center / contain no-repeat" }}
        aria-hidden
      />
      <span className="sr-only">نقطة — Noqta</span>
    </span>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  // Flips automatically in RTL layouts
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-4 rtl:-scale-x-100 ${className}`}
      aria-hidden
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

const buttonStyles = {
  primary: "bg-accent text-night hover:bg-accent-soft",
  secondary: "border border-line text-paper hover:border-paper",
  inverse: "bg-night text-cream hover:bg-night/85",
  /** Outline button for use on the lime background */
  "outline-night": "border border-night/30 text-night hover:border-night",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof buttonStyles;
  /** Opens in a new tab (Calendly, WhatsApp, social platforms) */
  external?: boolean;
};

export function ButtonLink({ variant = "primary", external, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link
      {...props}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${buttonStyles[variant]} ${className}`}
    >
      {children}
      <ArrowIcon className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-sm font-medium text-accent-fg">
      <span className="size-1.5 rounded-full bg-accent" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="dot-grid border-b border-line">
      <Container className="py-20 sm:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-2xl text-lg text-muted text-pretty">{subtitle}</p>}
      </Container>
    </section>
  );
}
