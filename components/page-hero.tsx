import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  imageAlt,
  parentHref,
  parentLabel,
}: {
  eyebrow: string
  title: string
  copy: string
  image: string
  imageAlt: string
  parentHref?: string
  parentLabel?: string
}) {
  return (
    <section className="relative isolate min-h-[58vh] overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#070b16]/62" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_78%,rgba(255,138,61,0.26),transparent_42%),radial-gradient(ellipse_at_82%_18%,rgba(77,111,214,0.2),transparent_40%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/40 to-transparent" />

      <div className="relative mx-auto flex min-h-[58vh] max-w-7xl flex-col justify-end px-4 pt-36 pb-16 sm:px-6">
        <p className="mb-4 text-xs tracking-[0.22em] text-white/70 uppercase">
          {parentHref && parentLabel ? (
            <>
              <Link href={parentHref} className="hover:text-white">
                {parentLabel}
              </Link>
              <span className="mx-2 text-white/35">/</span>
            </>
          ) : null}
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-heading text-4xl leading-[1.05] font-bold text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
          {copy}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Get a Free Estimate
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-7 text-sm font-semibold text-white backdrop-blur-md"
          >
            <Phone className="size-4" />
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
