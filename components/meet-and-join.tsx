import { Mail, Video } from 'lucide-react'
import { mailto, site } from '@/lib/site'

export function MeetAndJoin({ href = mailto }: { href?: string }) {
  return (
    <section id="meet" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-5 px-5 pb-20 md:grid-cols-2 md:pb-24">
        <div className="flex flex-col gap-5 rounded-3xl border p-8 md:p-10">
          <span className="flex size-12 items-center justify-center rounded-xl bg-navy-soft">
            <Video className="size-6" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">When &amp; where we meet</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">We meet virtually.</p>
          <ul className="flex flex-wrap gap-2" aria-label="Meeting platforms">
            <li className="rounded-full bg-navy-soft px-4 py-2 font-semibold">Zoom</li>
            <li className="rounded-full bg-navy-soft px-4 py-2 font-semibold">Google Meet</li>
          </ul>
        </div>
        <div id="join" className="flex scroll-mt-20 flex-col gap-5 rounded-3xl bg-navy p-8 text-navy-foreground md:p-10">
          <span className="flex size-12 items-center justify-center rounded-xl bg-navy-foreground/10">
            <Mail className="size-6" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">How to join</h2>
          <p className="text-lg leading-relaxed text-navy-foreground/80">Reach out over email &mdash; we&apos;d love to hear from you.</p>
          <a
            href={href}
            className="w-fit max-w-full break-all rounded-full bg-navy-foreground px-6 py-3 font-semibold text-navy transition-opacity hover:opacity-90"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  )
}
