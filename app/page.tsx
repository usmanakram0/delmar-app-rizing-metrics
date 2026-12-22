import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Hammer,
  Home,
  Layers3,
  Phone,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AmbientOrb } from "@/components/ambient-orb";
import { Reveal } from "@/components/reveal";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import { serviceAreas, site } from "@/lib/site";

const services = [
  {
    title: "Roofing",
    href: "/services/roofing",
    image: "/images/house-roof.jpg",
    copy: "Residential and commercial roof installation, repair, and replacement built for Delaware weather.",
  },
  {
    title: "Siding",
    href: "/services/siding",
    image: "/images/house-exterior.jpg",
    copy: "Siding installation and replacement that seals out moisture and refreshes the full exterior.",
  },
  {
    title: "Gutters",
    href: "/services/gutters",
    image: "/images/gutter.jpg",
    copy: "Gutter systems that move water away from the roof, siding, landscaping, and foundation.",
  },
  {
    title: "Decks",
    href: "/services/decks",
    image: "/images/house-deck.jpg",
    copy: "Deck construction, repair, and outdoor living upgrades with a clean, finished look.",
  },
  {
    title: "Commercial",
    href: "/services/roofing",
    image: "/images/roofer.jpg",
    copy: "Exterior work for businesses and property owners who need reliable scheduling and cleanup.",
  },
  {
    title: "Storm & Emergency",
    href: "/services/roofing/roof-replacement",
    image: "/images/house-roof.jpg",
    copy: "Fast response for storm damage, leaks, and urgent repairs during business hours.",
  },
];

const reasons = [
  {
    icon: Home,
    title: "Family-owned service",
    copy: "You speak with a real person who stays involved from estimate to final walkthrough.",
  },
  {
    icon: Hammer,
    title: "Experienced workmanship",
    copy: "Roofing, siding, gutters, and decks handled by a crew that grew up in the trade.",
  },
  {
    icon: Layers3,
    title: "Quality materials",
    copy: "Systems selected for humidity, wind, freeze-thaw cycles, and coastal exposure.",
  },
  {
    icon: ShieldCheck,
    title: "Manufacturer-backed warranties",
    copy: "Warranty coverage explained clearly during the final inspection.",
  },
  {
    icon: Wallet,
    title: "Financing options",
    copy: "Ask about available financing so needed exterior work does not have to wait.",
  },
  {
    icon: Sparkles,
    title: "Clean jobsites",
    copy: "Respectful crews, tidy cleanup, and straightforward communication.",
  },
];

const process = [
  {
    step: "01",
    title: "Request a free estimate",
    copy: "Call or request an estimate and tell us what the property needs.",
  },
  {
    step: "02",
    title: "On-site assessment",
    copy: "We inspect the work area and explain the options in plain language.",
  },
  {
    step: "03",
    title: "Detailed proposal",
    copy: "You receive a clear scope before any work begins.",
  },
  {
    step: "04",
    title: "Approve the project",
    copy: "Once you are ready, the work is scheduled around your timeline.",
  },
  {
    step: "05",
    title: "Professional install or repair",
    copy: "The crew handles materials, labor, and a clean jobsite.",
  },
  {
    step: "06",
    title: "Final inspection",
    copy: "We walk the finished work with you and review warranty coverage.",
  },
];

const faqs = [
  {
    q: "Do you serve my area?",
    a: "We are based in Magnolia and serve Dover, Camden, Wyoming, Smyrna, Milford, Lewes, Rehoboth Beach, and nearby Delaware communities.",
  },
  {
    q: "Do you handle both residential and commercial roofing?",
    a: "Yes. Delmar Roofing and Siding works on homes and commercial properties across the local service area.",
  },
  {
    q: "What happens after I request an estimate?",
    a: "A team member reviews the request, contacts you, and schedules an on-site assessment before preparing a proposal.",
  },
  {
    q: "Do you offer financing?",
    a: "Financing options are available. Ask during your estimate for current details.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-svh overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/house-roof.jpg"
          preload="metadata">
          <source src="/videos/hero-roofing.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#070b16]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_78%,rgba(255,138,61,0.28),transparent_42%),radial-gradient(ellipse_at_82%_18%,rgba(77,111,214,0.22),transparent_40%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/35 to-transparent" />

        <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-4 pt-32 pb-24 sm:px-6 lg:pb-16">
          <p className="mb-5 text-xs tracking-[0.22em] text-white/70 uppercase">
            Magnolia, Delaware · Family-owned
          </p>
          <h1 className="max-w-4xl font-heading text-4xl leading-[1.02] font-bold text-white sm:text-6xl lg:text-7xl">
            Protecting Delaware Homes with{" "}
            <span className="text-gradient">Quality Roofing & Exterior Solutions</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            Family-owned roofing, siding, gutters, and exterior renovation.
            Quality craftsmanship, reliable protection, and personalized service
            you can trust.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Get Your Free Estimate
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-7 text-sm font-semibold text-white backdrop-blur-md">
              <Phone className="size-4" />
              Call Our Roofing Experts
            </a>
          </div>
        </div>
      </section>

      <section className="scroll-mt-28 border-b border-white/8 px-4 py-8 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Home, label: "Family-owned business" },
            { icon: Clock3, label: "Local Delaware experience" },
            { icon: ShieldCheck, label: "Warranty-backed work" },
            { icon: BadgeCheck, label: "Free estimates" },
          ].map((item) => (
            <div
              key={item.label}
              className="glass-card flex min-h-[72px] items-center gap-3 rounded-2xl px-5 py-4">
              <item.icon className="size-5 shrink-0 text-primary" />
              <p className="text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-16 -left-20" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card relative overflow-hidden rounded-2xl p-2">
              <Image
                src="/images/house-exterior.jpg"
                alt="Finished home exterior"
                width={1200}
                height={900}
                className="h-[420px] w-full rounded-xl object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              About Delmar
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold sm:text-5xl">
              Family-run exteriors, done with care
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
              involvement, and clean jobsites.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Our story <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="top-10 -right-24" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Our services
            </p>
            <h2 className="text-gradient mt-4 max-w-2xl font-heading text-4xl font-bold sm:text-5xl">
              Full exterior coverage, without the clutter
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 40}>
                <Link
                  href={service.href}
                  className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-2xl font-bold">
                        {service.title}
                      </h3>
                      <ArrowRight className="size-4 text-primary transition duration-300 group-hover:translate-x-1" />
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                      {service.copy}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-24 -left-28" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Why choose us
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Built around trust and craftsmanship
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 40}>
                <div className="glass-card flex h-full min-h-[196px] flex-col rounded-2xl p-6">
                  <reason.icon className="size-5 text-primary" />
                  <h3 className="mt-4 font-heading text-xl font-bold">
                    {reason.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">
                    {reason.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="-right-20 bottom-10" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Projects
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              Recent roofing, gutter, and deck work
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-5 lg:grid-cols-3">
            {[
              { src: "/images/house-roof.jpg", label: "Roof replacement" },
              { src: "/images/gutter.jpg", label: "Gutter installation" },
              { src: "/images/house-deck.jpg", label: "Deck construction" },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 40}>
                <div className="glass-card group relative h-80 overflow-hidden rounded-2xl">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[#070b16]/35 transition duration-300 group-hover:bg-[#070b16]/20" />
                  <p className="absolute bottom-5 left-5 font-heading text-xl font-bold">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            View projects <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-16 -left-24" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Our process
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              From first call to final walkthrough
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
            {process.map((item, index) => (
              <Reveal key={item.step} delay={index * 30}>
                <div className="glass-card flex h-full min-h-[196px] flex-col rounded-2xl p-6">
                  <p className="font-heading text-sm font-bold tracking-[0.18em] text-primary">
                    {item.step}
                  </p>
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
        <AmbientOrb tone="navy" className="top-8 left-1/3" />
        <Reveal>
          <div className="glass-card relative mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-2xl px-6 py-12 sm:px-10 lg:grid-cols-[1.4fr_0.6fr]">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 right-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl"
            />
            <div>
              <p className="text-xs tracking-[0.22em] text-primary uppercase">
                Financing
              </p>
              <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
                Explore financing options
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                Financing is available for qualifying projects. Ask during your
                estimate for current options. Approval is never guaranteed.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Ask about financing
            </Link>
          </div>
        </Reveal>
      </section>

      <section
        id="reviews"
        className="relative isolate scroll-mt-28 overflow-visible px-4 pt-10 pb-32 sm:px-6 sm:pt-20 lg:pb-20">
        <AmbientOrb className="top-20 -right-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Customer reviews
            </p>
            <h2 className="text-gradient mt-4 font-heading text-3xl font-bold sm:text-4xl">
              What homeowners say
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Selected comments from local homeowners.
            </p>
          </Reveal>
          <div className="mt-8">
            <ReviewsCarousel />
          </div>
        </div>
      </section>

      <section id="areas" className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="-left-16 bottom-0" />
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
                className="glass-card rounded-full px-4 py-2 text-sm">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-10 -right-20" />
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
            <Accordion className="glass-card rounded-2xl px-4">
              {faqs.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="py-5 text-base hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="top-8 left-1/2 -translate-x-1/2" />
        <div className="glass-card relative mx-auto max-w-7xl overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,138,61,0.18),transparent_55%),radial-gradient(ellipse_at_80%_100%,rgba(77,111,214,0.14),transparent_50%)]"
          />
          <h2 className="text-gradient relative font-heading text-4xl font-bold sm:text-5xl">
            Ready to protect and improve your property?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            Call Delmar Roofing and Siding or request a free estimate for
            roofing, siding, gutters, or decks.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Get a Free Estimate
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/6 px-7 text-sm font-semibold backdrop-blur-md">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
