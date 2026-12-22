import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-visible border-t border-white/10 bg-[#0b1020]/80 pb-24 backdrop-blur-xl lg:pb-0">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="relative size-14 overflow-hidden rounded-full ring-2 ring-primary/40">
              <Image
                src="/logo/logo.png"
                alt="Delmar Roofing and Siding logo"
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="font-heading text-lg font-bold">{site.name}</p>
              <p className="text-sm text-muted-foreground">
                Family-owned exterior contractor
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Roofing, siding, gutters, and decks for homeowners across Magnolia,
            Dover, and nearby Delaware communities.
          </p>
        </div>
        <div>
          <p className="font-heading text-sm tracking-[0.18em] text-primary uppercase">
            Visit
          </p>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {site.address}
          </p>
          <a
            href={site.phoneHref}
            className="mt-2 block text-sm hover:text-primary">
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="block text-sm hover:text-primary">
            {site.email}
          </a>
        </div>
        <div>
          <p className="font-heading text-sm tracking-[0.18em] text-primary uppercase">
            Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {site.hours.map((item) => (
              <li key={item.day}>
                {item.day}: {item.time}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-5 inline-block text-sm text-primary hover:underline">
            Request an estimate
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-muted-foreground">
        © 2026 {site.legalName}.
      </div>
    </footer>
  );
}
