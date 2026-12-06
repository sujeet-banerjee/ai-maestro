import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pillars } from '@/lib/pillars'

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
          {pillars.map(({ icon: Icon, title, body, href }) => {
            const content = (
              <>
                <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-navy-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
                {href ? (
                  <span className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-primary">
                    View project
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                ) : null}
              </>
            )

            return (
              <li key={title} className="flex">
                {href ? (
                  <Link
                    href={href}
                    className="group flex w-full flex-col gap-4 rounded-2xl bg-card p-7 ring-primary transition-shadow hover:ring-2 focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex w-full flex-col gap-4 rounded-2xl bg-card p-7">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
