import { site, absoluteUrl } from './site'
import type { Faq, Service, CaseStudy } from '@/content/types'

const ORG_ID = `${site.url}/#organization`
const WEBSITE_ID = `${site.url}/#website`

/** Organization + ProfessionalService + WebSite — rendered once, in the root layout. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORG_ID,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/logo-512.png'), width: 512, height: 512 },
        image: absoluteUrl('/opengraph-image'),
        email: site.email,
        slogan: site.tagline,
        description: site.description,
        sameAs: [site.instagram.url],
        areaServed: site.areaServed.map((name) => ({ '@type': 'Country', name })),
        knowsAbout: site.knowsAbout,
        knowsLanguage: ['en'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: site.email,
          availableLanguage: ['English'],
          areaServed: 'US',
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: site.url,
        name: site.name,
        description: site.summary,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
    ],
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  }
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(`/services/${s.slug}`)}#service`,
    name: s.name === 'Websites' ? 'Website design and development' : s.name,
    serviceType: s.seoTitle,
    description: s.metaDescription,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: { '@type': 'BusinessAudience', name: 'Businesses in the United States' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.name} — what’s included`,
      itemListElement: s.included.map((it) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: it.title, description: it.text },
      })),
    },
  }
}

export function caseStudySchema(c: CaseStudy) {
  const url = absoluteUrl(`/work/${c.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: `${c.client}: ${c.h1.join(' ')}`,
    description: c.metaDescription,
    url,
    image: `${url}/opengraph-image`,
    inLanguage: 'en-US',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    about: {
      '@type': 'Organization',
      name: c.client,
      ...(c.url ? { url: c.url } : {}),
      description: c.industry,
    },
    keywords: c.services.join(', '),
  }
}

/** Service schema for standalone industry pages. */
export function landingServiceSchema({ name, description, path, audience }: { name: string; description: string; path: string; audience: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    url: absoluteUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: { '@type': 'BusinessAudience', name: audience },
  }
}
