import type { Metadata } from "next"
import { ServiceHub } from "@/components/service-hub"
import { decksHub } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Decks | Delmar Roofing and Siding",
  description:
    "Deck construction, repair, and finishing for Delaware homes.",
}

export default function DecksPage() {
  return <ServiceHub content={decksHub} />
}
