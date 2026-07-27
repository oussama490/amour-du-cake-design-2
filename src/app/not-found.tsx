import type { Metadata } from "next";
import Button from "@/components/Button";
import EditorialLabel from "@/components/EditorialLabel";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-wide px-sm py-3xl lg:px-lg">
      <EditorialLabel>Error 404</EditorialLabel>
      <h1 className="mt-md max-w-[20ch] font-display text-[clamp(2.2rem,1.4rem+4vw,4rem)] font-light leading-[1.05] text-balance text-ink-strong">
        This page does not exist.
      </h1>
      <div className="mt-lg h-px max-w-[20rem] bg-line-strong" />
      <p className="mt-md max-w-reading leading-relaxed text-ink-muted">
        The link may be incomplete, or the page may have moved.
      </p>
      <div className="mt-lg flex flex-wrap gap-sm">
        <Button href="/">Back to home</Button>
        <Button href="/creations" variant="outline">
          View creations
        </Button>
      </div>
    </section>
  );
}
