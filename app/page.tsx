import { Commands } from '@/components/landing/commands'
import { Faq } from '@/components/landing/faq'
import { Features } from '@/components/landing/features'
import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Install } from '@/components/landing/install'
import { Privacy } from '@/components/landing/privacy'
import { WhatItDoes } from '@/components/landing/what-it-does'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { siteConfig } from '@/lib/site'

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS, Linux, Windows',
  description: siteConfig.description,
  softwareVersion: siteConfig.version,
  license: 'https://opensource.org/license/mit',
  codeRepository: siteConfig.repoUrl,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Install />
        <WhatItDoes />
        <Features />
        <HowItWorks />
        <Commands />
        <Privacy />
        <Faq />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
    </>
  )
}
