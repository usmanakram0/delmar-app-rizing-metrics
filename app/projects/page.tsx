import type { Metadata } from "next"
import { AmbientOrb } from "@/components/ambient-orb"
import { EstimateBanner } from "@/components/estimate-banner"
import { PageHero } from "@/components/page-hero"
import { ProjectsGallery } from "@/components/projects-gallery"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Projects | Delmar Roofing and Siding",
  description:
    "Demo gallery of roofing, siding, gutter, and deck work for Delmar Roofing and Siding.",
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Recent exterior work"
        copy="A look at the kinds of roofing, siding, gutter, and deck projects this demo is built around."
        image="/images/house-deck.jpg"
        imageAlt="Home with a finished deck"
      />

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-10 -left-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Gallery
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Roofing, siding, gutters, and decks
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
              These photos are demo images for the UI. The live company gallery
              is still waiting on published project photos.
            </p>
          </Reveal>
          <div className="mt-10">
            <ProjectsGallery />
          </div>
        </div>
      </section>

      <EstimateBanner />
    </>
  )
}
