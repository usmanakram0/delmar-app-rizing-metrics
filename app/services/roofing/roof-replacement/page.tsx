import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { roofReplacement } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Roof Replacement | Delmar Roofing and Siding",
  description:
    "Full roof replacement for Delaware homes that need more than another patch repair.",
}

export default function RoofReplacementPage() {
  return <ServiceDetail content={roofReplacement} />
}
