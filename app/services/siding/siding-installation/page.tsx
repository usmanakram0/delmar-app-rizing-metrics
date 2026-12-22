import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { sidingInstallation } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Siding Installation | Delmar Roofing and Siding",
  description:
    "New siding installation for Delaware homes with worn or failing exteriors.",
}

export default function SidingInstallationPage() {
  return <ServiceDetail content={sidingInstallation} />
}
