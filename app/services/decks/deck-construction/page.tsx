import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { deckConstruction } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Deck Construction | Delmar Roofing and Siding",
  description:
    "Custom deck construction that adds usable outdoor living space.",
}

export default function DeckConstructionPage() {
  return <ServiceDetail content={deckConstruction} />
}
