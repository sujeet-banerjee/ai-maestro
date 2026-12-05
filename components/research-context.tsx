import { pillars } from '@/lib/pillars'

const related = pillars.filter((pillar) => !pillar.href)

export function ResearchContext() {
  return (
    <section className="bg-navy-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-20">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            The platforms behind the research
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            The areas ai-maestro builds platform support for.
          </p>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {related.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-4 rounded-2xl bg-card p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-navy-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
