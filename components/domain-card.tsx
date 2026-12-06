import { FlaskConical, ShieldCheck } from 'lucide-react'
import { site } from '@/lib/site'

const rows = [
  { icon: ShieldCheck, label: 'Enterprise Governance Readiness', host: site.domain },
  { icon: FlaskConical, label: 'Research projects', host: `*.${site.domain}` },
]

export function DomainCard() {
  return (
    <div className="rounded-3xl bg-navy p-3 text-navy-foreground shadow-2xl shadow-navy/20">
      <div className="flex items-center gap-3 px-3 pt-2 pb-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-navy-foreground/30" />
          <span className="size-2.5 rounded-full bg-navy-foreground/30" />
          <span className="size-2.5 rounded-full bg-navy-foreground/30" />
        </div>
        <div className="flex-1 truncate rounded-full bg-navy-foreground/10 px-4 py-1.5 font-mono text-sm">
          <span className="text-navy-foreground/60">https://</span>
          <span className="font-semibold">*</span>
          <span>.{site.domain}</span>
        </div>
      </div>
      <ul className="flex flex-col gap-2 rounded-2xl bg-background p-3 text-foreground">
        {rows.map(({ icon: Icon, label, host }) => (
          <li key={label} className="flex items-center gap-4 rounded-xl bg-navy-soft p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-navy text-navy-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="font-heading font-semibold">{label}</span>
              <span className="truncate font-mono text-sm text-muted-foreground">{host}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
