"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { projectItems } from "@/lib/inner-pages"
import { cn } from "@/lib/utils"

const filters = ["All", "Roofing", "Siding", "Gutters", "Decks"] as const

export function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All")
  const items = useMemo(
    () =>
      filter === "All"
        ? projectItems
        : projectItems.filter((item) => item.category === filter),
    [filter]
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              filter === item
                ? "border-primary/50 bg-primary text-primary-foreground"
                : "border-white/12 bg-white/4 text-white/80 hover:border-white/25"
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="glass-card group relative h-80 overflow-hidden rounded-2xl"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[#070b16]/35" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/70 to-transparent p-5 pt-16">
              <p className="text-xs tracking-[0.18em] text-primary uppercase">
                {item.category}
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold">{item.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
