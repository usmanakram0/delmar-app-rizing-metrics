import type { Metadata } from "next"
import { ServiceHub } from "@/components/service-hub"
import { guttersHub } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Gutters | Delmar Roofing and Siding",
  description:
    "Gutter installation, repair, cleaning, and maintenance for Delaware homes.",
}

export default function GuttersPage() {
  return <ServiceHub content={guttersHub} />
}
