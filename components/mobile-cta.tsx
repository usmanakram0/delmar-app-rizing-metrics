import Link from "next/link"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070b16]/90 p-3 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-medium"
        >
          <Phone className="size-4 text-primary" />
          Call
        </a>
        <Link
          href="/contact"
          className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
        >
          Free Estimate
        </Link>
      </div>
    </div>
  )
}
