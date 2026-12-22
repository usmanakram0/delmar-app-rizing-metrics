import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { gutterInstallation } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Gutter Installation | Delmar Roofing and Siding",
  description:
    "New gutter systems that move rain away from the roof, siding, and foundation.",
}

export default function GutterInstallationPage() {
  return <ServiceDetail content={gutterInstallation} />
}
