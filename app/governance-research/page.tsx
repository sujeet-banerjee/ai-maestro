import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { ResearchHero, researchMailto } from '@/components/research-hero'
import { ResearchContext } from '@/components/research-context'
import { MeetAndJoin } from '@/components/meet-and-join'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Governance Research — ai-maestro',
  description: 'Engage with ai-maestro on governance research for Healthcare and Finance provider businesses.',
}

export default function GovernanceResearchPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ResearchHero />
        <ResearchContext />
        <div className="pt-16 md:pt-20">
          <MeetAndJoin href={researchMailto} />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
