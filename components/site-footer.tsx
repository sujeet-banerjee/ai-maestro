import { mailto, site } from '@/lib/site'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-foreground">
          <Logo />
          <span className="font-heading font-semibold">{site.name}</span>
          <span className="text-muted-foreground">&middot; *.{site.domain}</span>
        </div>
        <a href={mailto} className="hover:text-foreground">
          {site.email}
        </a>
      </div>
    </footer>
  )
}
