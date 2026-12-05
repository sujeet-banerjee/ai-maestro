import Link from 'next/link'
import { ArrowLeft, FlaskConical, Mail } from 'lucide-react'
import { mailtoFor } from '@/lib/site'

export const researchMailto = mailtoFor('Governance Research')

export function ResearchHero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-12 pb-16 md:pt-16 md:pb-20">
      <Link
        href="/#what-we-do"
        className="flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to what we do
      </Link>

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-navy-foreground">
            <FlaskConical className="size-6" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-navy-soft px-3 py-1 text-sm font-semibold">Research project</span>
        </div>
        <h1 className="font-heading text-5xl font-semibold tracking-tight text-balance md:text-7xl">
          Governance Research
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground text-pretty">
          Engage with us on governance research for Healthcare and Finance provider businesses.
        </p>
        <a
          href={researchMailto}
          className="flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Mail className="size-4" aria-hidden="true" />
          Engage with us
        </a>
      </div>
    </section>
  )
}
