import { Check } from "lucide-react"
import { AmbientOrb } from "@/components/ambient-orb"
import { EstimateBanner } from "@/components/estimate-banner"
import { FaqList } from "@/components/faq-list"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import type { ServiceDetailContent } from "@/lib/inner-pages"

export function ServiceDetail({ content }: { content: ServiceDetailContent }) {
  return (
    <>
      <PageHero
        eyebrow={content.title}
        title={content.title}
        copy={content.copy}
        image={content.image}
        imageAlt={content.imageAlt}
        parentHref={content.parentHref}
        parentLabel={content.parentLabel}
      />

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-10 -left-16" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Overview
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              What this work covers
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              {content.body}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-heading text-xl font-bold">What’s included</h3>
              <ul className="mt-5 space-y-4">
                {content.included.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="top-8 -right-16" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              FAQ
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Common questions
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <FaqList items={content.faqs} />
          </Reveal>
        </div>
      </section>

      <EstimateBanner />
    </>
  )
}
