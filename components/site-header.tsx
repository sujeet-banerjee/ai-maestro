import { mailto, site } from '@/lib/site'
import { Logo } from '@/components/logo'

const links = [
  { href: '/#what-we-do', label: 'What we do' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#meet', label: 'Meet' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <Logo />
          <span className="font-heading text-lg font-semibold tracking-tight">{site.name}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={mailto}
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get in touch
        </a>
      </div>
    </header>
  )
}
