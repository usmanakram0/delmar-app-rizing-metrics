import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AmbientOrb } from "@/components/ambient-orb"
import { EstimateBanner } from "@/components/estimate-banner"
import { FaqList } from "@/components/faq-list"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import type { ServiceHubContent } from "@/lib/inner-pages"

export function ServiceHub({ content }: { content: ServiceHubContent }) {
  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        copy={content.copy}
        image={content.image}
        imageAlt={content.imageAlt}
      />

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-10 -left-16" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              {content.eyebrow}
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              {content.introTitle}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-base leading-8 text-muted-foreground">
              {content.intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="top-10 -right-20" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Services
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              What we handle in this category
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2">
            {content.services.map((service, index) => (
              <Reveal key={service.title} delay={index * 40}>
                {service.ready && service.href ? (
                  <Link
                    href={service.href}
                    className="glass-card group flex h-full flex-col rounded-2xl p-6"
                  >
                    <h3 className="font-heading text-2xl font-bold">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                      {service.copy}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View service <ArrowRight className="size-4" />
                    </span>
                  </Link>
                ) : (
                  <div className="glass-card flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-2xl font-bold">
                        {service.title}
                      </h3>
                      <span className="rounded-full border border-white/12 px-3 py-1 text-xs tracking-[0.16em] text-white/50 uppercase">
                        Soon
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                      {service.copy}
                    </p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-8 -left-16" />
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
