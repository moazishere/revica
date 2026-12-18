export type Accent = 'blue' | 'pink' | 'lime'

export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  n: string
  /** The verb on the pill, e.g. "Design" */
  verb: string
  /** Short service name, shown on hover and in menus */
  name: string
  /** Completes the sentence "We {verb} your {obj}." */
  obj: string
  accent: Accent
  /** One line for cards */
  short: string
  seoTitle: string
  metaDescription: string
  h1: [string, string]
  lede: string
  intro: string[]
  included: { title: string; text: string }[]
  process: { title: string; text: string }[]
  goodFor: string[]
  caseSlug?: string
  caseNote?: string
  faqs: Faq[]
}

export type Stat = { value: string; label: string; detail?: string }

export type Comparison = {
  label: string
  before: number
  after: number
  format?: 'number' | 'percent' | 'position'
  note?: string
}

export type CaseStudy = {
  slug: string
  n: string
  client: string
  accent: Accent
  tag: string
  url?: string
  displayUrl?: string
  year?: string
  location?: string
  industry: string
  services: string[]
  seoTitle: string
  metaDescription: string
  h1: [string, string]
  lede: string
  /** One-paragraph teaser used on the home page and work index */
  teaser: string
  headlineStats: Stat[]
  /** Customer journey before vs after — for stories that are better told without numbers */
  journey?: { before: string[]; after: string[] }
  challenge: { title: string; paragraphs: string[]; bullets?: string[] }
  approach: { title: string; paragraphs: string[]; steps: { title: string; text: string }[] }
  results: {
    title: string
    paragraphs: string[]
    source?: string
    comparisons?: Comparison[]
    highlights?: Stat[]
    outcomes?: { title: string; text: string }[]
  }
  ai?: { title: string; paragraphs: string[]; before: Stat; after: Stat; note: string }
  usLesson: { title: string; text: string }
}
