import type { Metadata } from "next"
import Image from "next/image"
import {
  BadgeCheck,
  Home,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react"
import { AmbientOrb } from "@/components/ambient-orb"
import { EstimateBanner } from "@/components/estimate-banner"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { ReviewsCarousel } from "@/components/reviews-carousel"
import { serviceAreas } from "@/lib/site"

export const metadata: Metadata = {
  title: "About Delmar Roofing and Siding | Magnolia, DE",
  description:
    "Family-owned exterior contractor based in Magnolia, Delaware. Roofing, siding, gutters, and decks for central and coastal communities.",
}

const values = [
  {
    icon: Home,
    title: "Family-owned focus",
    copy: "You speak with a real person who stays involved from the first call through the final walkthrough.",
  },
  {
    icon: ShieldCheck,
    title: "Manufacturer-backed warranties",
    copy: "Warranty coverage is explained clearly so you know what protects the work after the crew leaves.",
  },
  {
    icon: Wallet,
    title: "Financing available",
    copy: "Ask about financing so needed roof, siding, gutter, or deck work does not have to wait.",
  },
  {
    icon: Sparkles,
    title: "Clean jobsites",
    copy: "Crews treat the property with care, clear debris, and leave the site tidy.",
  },
  {
    icon: MessageSquare,
    title: "Straight communication",
    copy: "You get honest answers about scope, materials, and what to expect.",
  },
  {
    icon: BadgeCheck,
    title: "Full exterior coverage",
    copy: "Roofing, siding, gutters, and decks handled together so you are not coordinating several contractors.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Family-run exteriors, done with care"
        copy="Delmar Roofing and Siding is a family-owned exterior contractor based in Magnolia, serving homeowners across central and coastal Delaware."
        image="/images/house-exterior.jpg"
        imageAlt="Finished home exterior"
      />

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-12 -left-16" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card relative overflow-hidden rounded-2xl p-2">
              <Image
                src="/images/roofer.jpg"
                alt="Roofer working on a residential roof"
                width={1200}
                height={900}
                className="h-[420px] w-full rounded-xl object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Our story
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Small enough to know your name
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              Delmar Roofing and Siding was built on a simple idea: homeowners
              in central and coastal Delaware deserve the quality of a large
              contractor and the care of a neighbor who actually shows up. We
              stay small enough to know your name and capable enough to handle
              the project from start to finish.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              The owner grew up in this industry. That background shapes how
              every job is managed: straightforward communication, personal
              involvement, and clean jobsites. The goal is to keep the company
              family-run, keep the standards high, and never treat a customer
              like another ticket number.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="top-8 -right-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              What you can count on
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Built around trust and craftsmanship
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
            {values.map((item, index) => (
              <Reveal key={item.title} delay={index * 40}>
                <div className="glass-card flex h-full min-h-[196px] flex-col rounded-2xl p-6">
                  <item.icon className="size-5 text-primary" />
                  <h3 className="mt-4 font-heading text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-10 -left-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Areas we serve
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Based in Magnolia. Working across Delaware.
            </h2>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="glass-card rounded-full px-4 py-2 text-sm"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-16 -right-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Customer reviews
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              What homeowners say
            </h2>
          </Reveal>
          <div className="mt-8">
            <ReviewsCarousel />
          </div>
        </div>
      </section>

      <EstimateBanner />
    </>
  )
}
