import { ClipboardCheck, Eye, FlaskConical, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    icon: ShieldCheck,
    title: 'AI-Governance',
    body: 'Platform support for governing how AI is used across your business.',
  },
  {
    icon: Eye,
    title: 'Audit-ready views',
    body: 'Views designed so your work is ready when it is time for an audit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Compliance tracking',
    body: 'Keep track of compliance as part of everyday operations.',
  },
  {
    icon: FlaskConical,
    title: 'Governance Research',
    body: 'Engage with us',
  },
]

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="scroll-mt-20 bg-navy-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-24">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            What we do
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            We build platforms that accelerate business for Healthcare and Finance provider businesses.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, body }) => (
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
