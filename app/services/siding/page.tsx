import type { Metadata } from "next"
import { ServiceHub } from "@/components/service-hub"
import { sidingHub } from "@/lib/inner-pages"

export const metadata: Metadata = {
  title: "Siding | Delmar Roofing and Siding",
  description:
    "Siding installation, repair, and replacement for homes and businesses in Delaware.",
}

export default function SidingPage() {
  return <ServiceHub content={sidingHub} />
}
