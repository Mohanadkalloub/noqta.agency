// Runs during HTML parsing on full page loads. On the client it renders as
// text/plain so React doesn't warn about (or try to run) a script tag.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
