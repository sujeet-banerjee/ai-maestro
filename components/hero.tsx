import { ArrowRight, Mail } from 'lucide-react'
import { mailto, site } from '@/lib/site'
import { DomainCard } from '@/components/domain-card'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-20 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col gap-6">
        <p className="rise w-fit rounded-full bg-navy-soft px-3 py-1 text-sm font-semibold">
          Healthcare &middot; Finance
        </p>
        <h1
          className="rise font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl"
          style={{ animationDelay: '80ms' }}
        >
          Platforms that accelerate business, with AI&nbsp;governance built&nbsp;in.
        </h1>
        <p
          className="rise max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          style={{ animationDelay: '160ms' }}
        >
          {site.name} builds platforms with support for AI-Governance, audit-ready views, and compliance
          tracking for Healthcare and Finance provider businesses.
        </p>
        <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden="true" />
            Join us
          </a>
          <a
            href="#what-we-do"
            className="inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition-colors hover:bg-navy-soft"
          >
            What we do
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="rise" style={{ animationDelay: '320ms' }}>
        <DomainCard />
      </div>
    </section>
  )
}
