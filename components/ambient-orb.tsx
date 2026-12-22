import { cn } from "@/lib/utils"

export function AmbientOrb({
  tone = "ember",
  className,
}: {
  tone?: "ember" | "navy"
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96",
        tone === "ember" ? "bg-primary/20" : "bg-[#4d6fd6]/18",
        className
      )}
    />
  )
}
