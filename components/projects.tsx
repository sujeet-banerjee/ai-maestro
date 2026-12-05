import { site } from '@/lib/site'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:py-24">
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            One home for our research projects
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            This page is the start-up page for {site.name}. Our research projects are hosted
            on their own subdomains under {site.domain}.
          </p>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border p-6 font-mono text-sm md:text-base">
          <p className="flex flex-wrap items-baseline gap-x-1">
            <span className="rounded-md bg-navy px-2 py-0.5 font-semibold text-navy-foreground">project</span>
            <span>.{site.domain}</span>
          </p>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            Each project gets its own address &mdash; swap in the project name to visit it.
          </p>
        </div>
      </div>
    </section>
  )
}
