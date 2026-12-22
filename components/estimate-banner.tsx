import Link from "next/link"
import { AmbientOrb } from "@/components/ambient-orb"
import { site } from "@/lib/site"

export function EstimateBanner({
  title = "Ready to protect and improve your property?",
  copy = "Call Delmar Roofing and Siding or request a free estimate for roofing, siding, gutters, or decks.",
}: {
  title?: string
  copy?: string
}) {
  return (
    <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
      <AmbientOrb className="top-8 left-1/2 -translate-x-1/2" />
      <div className="glass-card relative mx-auto max-w-7xl overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,138,61,0.18),transparent_55%),radial-gradient(ellipse_at_80%_100%,rgba(77,111,214,0.14),transparent_50%)]"
        />
        <h2 className="text-gradient relative font-heading text-4xl font-bold sm:text-5xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
          {copy}
        </p>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Get a Free Estimate
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/6 px-7 text-sm font-semibold backdrop-blur-md"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
