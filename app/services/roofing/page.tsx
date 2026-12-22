import type { Metadata } from "next"
import { ServiceHub } from "@/components/service-hub"
import { roofingHub } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Roofing | Delmar Roofing and Siding",
  description:
    "Residential and commercial roofing installation, repair, and replacement in Magnolia, Dover, and nearby Delaware communities.",
}

export default function RoofingPage() {
  return <ServiceHub content={roofingHub} />
}
