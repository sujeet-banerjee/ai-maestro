import { ClipboardCheck, Eye, FlaskConical, ShieldCheck, type LucideIcon } from 'lucide-react'

export type Pillar = {
  icon: LucideIcon
  title: string
  body: string
  href?: string
}

export const pillars: Pillar[] = [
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
    href: '/governance-research',
  },
]
