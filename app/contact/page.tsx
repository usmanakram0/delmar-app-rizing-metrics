import type { Metadata } from "next"
import { Clock3, Mail, MapPin, Phone } from "lucide-react"
import { AmbientOrb } from "@/components/ambient-orb"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { serviceAreas, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Delmar Roofing and Siding | Free Estimates",
  description:
    "Request a free estimate from Delmar Roofing and Siding in Magnolia, Delaware. Call (410) 310-7072 during business hours.",
}

const steps = [
  {
    step: "01",
    title: "Send your request",
    copy: "Share your name, city, and a short description of the work.",
  },
  {
    step: "02",
    title: "We reach out",
    copy: "A person from the team contacts you to ask follow-up questions.",
  },
  {
    step: "03",
    title: "On-site assessment",
    copy: "We look at the property and explain the options in plain language.",
  },
  {
    step: "04",
    title: "Work on your timeline",
    copy: "After you approve the scope, the project is scheduled around you.",
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get a free estimate"
        copy="Reach out during business hours and you will hear from someone who can actually answer your questions."
        image="/images/house-roof.jpg"
        imageAlt="Home roof in Delaware"
      />

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb className="-top-10 -left-16" />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-4">
              <InfoCard
                icon={Phone}
                label="Phone"
                value={site.phone}
                href={site.phoneHref}
                note="Best way to reach us for urgent questions"
              />
              <InfoCard
                icon={Mail}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
                note="We respond within 2 business hours"
              />
              <InfoCard
                icon={MapPin}
                label="Office"
                value={site.address}
                note="Serving the local area by appointment"
              />
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <Clock3 className="size-5 text-primary" />
                  <p className="font-heading text-lg font-bold">Hours</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {site.hours.map((item) => (
                    <li key={item.day}>
                      {item.day}: {item.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="relative isolate scroll-mt-28 overflow-visible px-4 py-20 sm:px-6">
        <AmbientOrb tone="navy" className="top-8 -right-16" />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              After you reach out
            </p>
            <h2 className="text-gradient mt-4 font-heading text-4xl font-bold">
              What happens next
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((item, index) => (
              <Reveal key={item.step} delay={index * 40}>
                <div className="glass-card flex h-full min-h-[180px] flex-col rounded-2xl p-6">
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
          <div className="mt-10 flex flex-wrap gap-3">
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
    </>
  )
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  note,
}: {
  icon: typeof Phone
  label: string
  value: string
  href?: string
  note: string
}) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3">
        <Icon className="size-5 text-primary" />
        <p className="text-xs tracking-[0.18em] text-primary uppercase">
          {label}
        </p>
      </div>
      {href ? (
        <a
          href={href}
          className="mt-3 block font-heading text-lg font-bold break-all hover:text-primary sm:text-xl"
        >
          {value}
        </a>
      ) : (
        <p className="mt-3 font-heading text-lg font-bold break-words sm:text-xl">
          {value}
        </p>
      )}
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    </div>
  )
}
