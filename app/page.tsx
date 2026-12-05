import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { WhatWeDo } from '@/components/what-we-do'
import { Projects } from '@/components/projects'
import { MeetAndJoin } from '@/components/meet-and-join'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WhatWeDo />
        <Projects />
        <MeetAndJoin />
      </main>
      <SiteFooter />
    </>
  )
}
