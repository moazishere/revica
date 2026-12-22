/**
 * Single source of truth for facts about Revica.
 * Every page, the JSON-LD, llms.txt and the OG images read from here,
 * so search engines and AI assistants see one consistent description.
 */

export const site = {
  name: 'Revica',
  legalName: 'Revica',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.revicatech.com').replace(/\/$/, ''),
  email: 'revicatech@gmail.com',
  instagram: {
    handle: '@_revica_',
    url: 'https://www.instagram.com/_revica_/',
  },
  tagline: 'Built to be remembered.',
  /** The one-sentence entity statement. Keep it identical everywhere (site, Instagram bio, directories). */
  summary:
    'Revica is a remote-first studio that builds websites, growth marketing and AI systems for businesses in the United States.',
  description:
    'Businesses that need to get found get a website, SEO, Google Ads and a 90-day growth plan. Businesses that are already growing get AI systems: operations assistants, RAG (AI that answers from their own documents) and custom AI apps.',
  defaultTitle: 'Revica — Web Design, SEO & AI Systems for US Businesses',
  areaServed: ['United States', 'Lebanon', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Jordan'],
  knowsAbout: [
    'Website design',
    'Web development',
    'Next.js',
    'React',
    'Web applications',
    'Business systems',
    'Search engine optimization',
    'Local SEO',
    'Generative engine optimization',
    'Google Ads',
    'Google Business Profile',
    'Social media marketing',
    'Online reviews',
    'AI agents',
    'AI systems',
    'Retrieval-augmented generation (RAG)',
    'AI application development',
    'Workflow automation',
    'Marketing automation',
  ],
} as const

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/growth-plan', label: 'Growth plan' },
  { href: '/services/ai-systems', label: 'AI' },
  { href: '/about', label: 'About' },
] as const

export const auditMailto = `mailto:${site.email}?subject=${encodeURIComponent(
  'Free growth audit request',
)}&body=${encodeURIComponent(
  'Hi Revica,\n\nBusiness name:\nWebsite (if any):\nCity / state:\nWhat I want more of (calls, bookings, orders, reviews):\n\nThanks!',
)}`

export const workflowMailto = `mailto:${site.email}?subject=${encodeURIComponent(
  'One workflow: 15-minute call',
)}&body=${encodeURIComponent(
  'Hi Revica,\n\nCompany:\nThe workflow that costs us the most time:\nTools we use today:\nGood times for a 15-minute call:\n\nThanks!',
)}`

export const projectMailto = `mailto:${site.email}?subject=${encodeURIComponent('New project')}`

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '' : path}`
