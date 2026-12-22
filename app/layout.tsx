import type { Metadata } from "next"
import { Outfit, Syne } from "next/font/google"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { MobileCta } from "@/components/mobile-cta"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
})

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "Delmar Roofing and Siding | Roofing in Dover, DE",
  description:
    "Family-owned roofing, siding, gutters, and deck contractor based in Magnolia, Delaware. Serving Dover and surrounding communities.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${syne.variable} dark h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="relative flex min-h-full flex-col">
        <SiteHeader />
        <div className="flex min-h-full flex-1 flex-col overflow-x-hidden">
          <main className="flex-1 pb-24 lg:pb-0">{children}</main>
          <SiteFooter />
        </div>
        <MobileCta />
      </body>
    </html>
  )
}
