import type { CaseStudy } from './types'

/**
 * Tracecool numbers come from the client's Google Search Console exports (web search):
 *   before = Jun 15 – Sep 14, 2026 (old WordPress site)
 *   after  = Sep 17 – Dec 16, 2026 (new Revica site)
 *   AI features: Jun 15 – Sep 14 vs Sep 29 – Dec 16, 2026 (Search Console "Generative AI features" report)
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'tracecool',
    n: '01',
    client: 'Tracecool',
    accent: 'blue',
    tag: 'HVAC · Engineering',
    url: 'https://www.tracecool.com',
    displayUrl: 'tracecool.com',
    year: '2026',
    location: 'Lebanon · projects worldwide',
    industry: 'HVAC engineering and supply',
    services: ['UI/UX design', 'Website rebuild', 'SEO', 'Google Ads', 'AI search'],
    seoTitle: 'Tracecool Case Study — HVAC Website Rebuild, SEO & Google Ads',
    metaDescription:
      'How Revica rebuilt Tracecool’s slow WordPress site from scratch: new UI/UX, SEO and Google Ads. Google clicks up 2.3×, homepage from page two to page one, +57% visibility in Google’s AI features.',
    h1: ['From a slow WordPress template', 'to page one.'],
    lede: 'We rebuilt a leading Lebanese HVAC company’s website from scratch — new UI/UX, SEO and Google Ads — and moved them into the top results for HVAC in Lebanon.',
    teaser:
      'Tracecool had a slow, dated WordPress template that sat on page two of Google. We met the team, rebuilt the site from scratch with a clearer UI/UX, SEO and Google Ads — and in three months their clicks from Google more than doubled.',
    headlineStats: [
      { value: '2.3×', label: 'more clicks from Google', detail: '26 → 59 in three months' },
      { value: 'Page 1', label: 'for the homepage', detail: 'Average position 11.1 → 5.6' },
      { value: 'Top 3', label: 'for “HVAC Lebanon”', detail: 'Up from position 18' },
      { value: '+57%', label: 'visibility in Google’s AI features', detail: '53 → 83 impressions' },
    ],
    challenge: {
      title: 'A serious engineering company, hidden behind a template.',
      paragraphs: [
        'Tracecool designs and supplies VRF systems, chillers, ventilation and precision cooling for projects in Lebanon and abroad. Consultants, contractors and project owners trust them with complex buildings. Their website told a different story.',
        'It ran on an off-the-shelf WordPress template: dated, slow to load and awkward to use on a phone. Products and solutions were hard to find, so visitors left before asking for a quote. On Google, the homepage sat on page two — and dozens of leftover junk URLs from the old WordPress install were showing in search results under the Tracecool name.',
        'When an engineer in Beirut searched for an HVAC company, Tracecool’s competitors came first.',
      ],
      bullets: ['Bad UI and a confusing experience', 'Slow pages, especially on mobile', 'Not on the first page of Google', 'Junk URLs diluting the brand in search'],
    },
    approach: {
      title: 'We met the team, then rebuilt everything from scratch.',
      paragraphs: [
        'We started with conversations, not wireframes: how Tracecool’s clients choose an HVAC partner, which questions they ask before a quote, and which products matter most. Then we threw out the template.',
      ],
      steps: [
        { title: 'A new UI/UX', text: 'A clear path through solutions, services and products, with “Get a quote” and WhatsApp one tap away on every page.' },
        { title: 'A custom, fast build', text: 'Built from scratch — no template, no plugin pile-up — mobile-first and with a language switch.' },
        { title: 'Every product on its own page', text: 'Products, solutions and services each got a clean, indexable page, so each can rank for its own searches.' },
        { title: 'Technical SEO', text: 'Clean URLs, titles, structured data, sitemaps and Search Console — and the old junk URLs cleared out of Google.' },
        { title: 'Google Ads', text: 'Targeted campaigns for high-intent HVAC searches in Lebanon, sending traffic to pages built to convert.' },
      ],
    },
    results: {
      title: 'Three months later.',
      paragraphs: [
        'The numbers below compare the last three months of the old WordPress site with the first three months of the new one, straight from Google Search Console.',
        'Total impressions dipped slightly as junk pages dropped out of Google — but the people who did see Tracecool clicked far more often. The click-through rate more than doubled, because the result now looks like a company worth calling. Twice as many real pages now appear in Google, and product pages rank near the top for specific technical searches, like three-stage heating systems and clean-room air control.',
      ],
      source: 'Source: Google Search Console, web search. Before: Jun 15 – Sep 14, 2026 (old site). After: Sep 17 – Dec 16, 2026 (new site).',
      comparisons: [
        { label: 'Clicks from Google', before: 26, after: 59 },
        { label: 'Click-through rate', before: 4.2, after: 10.9, format: 'percent' },
        { label: 'Clicks from Lebanon', before: 20, after: 44 },
        { label: 'Real pages showing in Google', before: 13, after: 26 },
      ],
      highlights: [
        { value: '11.1 → 5.6', label: 'Homepage average position', detail: 'From page two to page one' },
        { value: '18 → 2.5', label: 'Position for “HVAC Lebanon”', detail: 'Into the top 3' },
        { value: '44 → 8', label: 'Junk URLs in Google', detail: 'Cleaned out after the rebuild' },
        { value: '#1', label: 'For the brand name', detail: '“tracecool” now ranks first' },
      ],
    },
    ai: {
      title: 'Showing up in AI answers, too.',
      paragraphs: [
        'Search is changing. Google now answers many questions with AI Overviews and AI Mode, and buyers ask ChatGPT and Perplexity for recommendations. A business that isn’t clearly described on the web doesn’t make it into those answers.',
        'Because the new site explains every product, solution and service in clear, structured pages, Google’s AI features show Tracecool more often — even in a shorter measurement window after launch.',
      ],
      before: { value: '53', label: 'impressions in Google’s AI features', detail: 'Jun 15 – Sep 14 · 3 clicks' },
      after: { value: '83', label: 'impressions in Google’s AI features', detail: 'Sep 29 – Dec 16 · 5 clicks' },
      note: 'Source: Google Search Console, Generative AI features report.',
    },
    usLesson: {
      title: 'Why this matters for US businesses',
      text: 'HVAC is one of the most competitive local categories in the US, and most contractors and suppliers still run on templates. The same playbook — a fast custom site, one page per product and service, clean technical SEO and focused Google Ads — is what we bring to American service businesses.',
    },
  },
  {
    slug: 'taiba-dates',
    n: '02',
    client: 'Taiba Dates',
    accent: 'pink',
    tag: 'Food brand',
    industry: 'Premium dates — food brand',
    services: ['Brand website', 'Product catalog', 'UX design', 'Mobile-first build'],
    seoTitle: 'Taiba Dates Case Study — From WhatsApp & PDF Catalogs to a Digital Storefront',
    metaDescription:
      'How Revica built Taiba Dates’ first website: a product catalog customers can browse on their own, with easy contact — replacing WhatsApp chats, PDF catalogs and repeated questions.',
    h1: ['From WhatsApp and PDFs', 'to a catalog anyone can browse.'],
    lede: 'Taiba had great products and no website. Every customer had to start a chat just to see what they sell. We built a digital storefront that lets people browse first and reach the team when they’re ready.',
    teaser:
      'Taiba had no website. To see the products, every customer had to message on WhatsApp, wait for a PDF catalog, then ask the same questions. We built a site where anyone can browse every item and get in touch easily — no chat needed.',
    headlineStats: [],
    journey: {
      before: ['Send a WhatsApp message', 'Wait for a PDF catalog', 'Ask about varieties and boxes', 'Ask how to order', 'Maybe buy'],
      after: ['Open the website', 'Browse every product', 'Get in touch in one tap'],
    },
    challenge: {
      title: 'Every sale started with “can you send me the catalog?”',
      paragraphs: [
        'Taiba sells premium dates — the kind of product people want to see before they buy. But there was no website. The only way to see the range was to send a WhatsApp message.',
        'The team would reply with a PDF catalog. Then came the questions: which varieties, which box sizes, what is available, how to order. The same conversation, one chat at a time, every day.',
        'It was slow for customers and it ate hours of the team’s time. And many people simply never sent that first message — they wanted to look around first, and there was nowhere to look.',
      ],
      bullets: ['No website or online presence', 'Products only visible through WhatsApp', 'A PDF catalog sent by hand to every customer', 'The same questions answered over and over'],
    },
    approach: {
      title: 'We built the digital experience the products deserved.',
      paragraphs: [
        'The goal was simple: let customers see everything and understand it on their own — then make getting in touch effortless when they’re ready.',
      ],
      steps: [
        { title: 'A brand website', text: 'A home for Taiba online that presents the product with the same care it is grown with.' },
        { title: 'A browsable product catalog', text: 'Every item with photos and details, organized so customers find what they want in seconds — no PDF.' },
        { title: 'Answers on the page', text: 'The questions customers used to ask in chat are answered right where they look.' },
        { title: 'Easy contact, anywhere', text: 'When a customer is ready, reaching the team is one tap away — without starting from “what do you have?”.' },
        { title: 'Mobile-first', text: 'Designed for the phone, because that’s where customers were already talking to Taiba.' },
      ],
    },
    results: {
      title: 'What changed.',
      paragraphs: [
        'Taiba went from invisible online to a storefront that works around the clock. Customers can see the full range on their own time, and the conversations the team does have now start further along.',
      ],
      outcomes: [
        { title: 'Browse without a chat', text: 'Anyone can see every product, anytime — no message, no waiting for a PDF.' },
        { title: 'Fewer repeated questions', text: 'Product details live on the page instead of in hundreds of chat replies.' },
        { title: 'Easier to reach', text: 'Contact is simple from every page, so interested customers get in touch faster.' },
        { title: 'A brand people can share', text: 'A link to send friends and clients instead of forwarding a PDF.' },
      ],
    },
    usLesson: {
      title: 'Why this matters for US businesses',
      text: 'Many US small businesses still sell through DMs, texts and PDF price lists — bakeries, florists, wholesalers, specialty food brands. A clear, fast catalog saves hours every week and catches the customers who would never send that first message.',
    },
  },
]

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)
