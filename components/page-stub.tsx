import Link from "next/link"

export function PageStub({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <section className="px-4 pt-36 pb-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs tracking-[0.28em] text-primary uppercase">{eyebrow}</p>
        <h1 className="text-gradient mt-4 font-heading text-4xl font-bold sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{copy}</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full border border-white/15 px-6 text-sm"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  )
}
