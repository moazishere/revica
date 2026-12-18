import type { Accent, Faq } from './types'

export const channels: { n: string; title: string; accent: Accent; text: string; href: string }[] = [
  { n: '01', title: 'Website', accent: 'blue', text: 'A fast, brand-led site designed to turn visitors into calls, bookings and orders.', href: '/services/web-design' },
  { n: '02', title: 'Google Ads', accent: 'pink', text: 'Search and local campaigns that reach people ready to buy — tracked to real leads.', href: '/services/google-ads' },
  { n: '03', title: 'Social media', accent: 'lime', text: 'Content and community that keep your brand visible, active and trusted.', href: '/services/social-media' },
  { n: '04', title: 'SEO & AI search', accent: 'blue', text: 'Rank on Google — and get recommended in ChatGPT, AI Overviews and Perplexity.', href: '/services/seo' },
  { n: '05', title: 'Google profile', accent: 'pink', text: 'A complete, optimized Google Business Profile to win local searches and Maps.', href: '/services/seo' },
  { n: '06', title: 'Reviews', accent: 'lime', text: 'A steady system for earning 5-star reviews — and replying to every one.', href: '/growth-plan#reviews' },
]

export const phases = [
  {
    n: '01',
    days: 'Days 1–30',
    name: 'Foundation',
    accent: 'lime' as Accent,
    promise: 'Fix what’s leaking.',
    text: 'Before spending on ads, we make sure every visitor has a reason to stay and an easy way to reach you.',
    items: [
      'Growth audit: website, speed, SEO, Google profile, reviews and competitors',
      'Website fixes — or a rebuild if the site is holding you back',
      'Tracking: Google Analytics 4, Search Console, Bing, calls and forms',
      'Google Business Profile completed and optimized',
      'Review request system set up',
    ],
    deliverable: 'Your growth audit and 90-day roadmap',
  },
  {
    n: '02',
    days: 'Days 31–60',
    name: 'Visibility',
    accent: 'pink' as Accent,
    promise: 'Get in front of buyers.',
    text: 'With the foundation solid, we put your business where customers are already looking.',
    items: [
      'Google Ads live on high-intent searches in your service area',
      'SEO pages for each service and each area you cover',
      'AI search basics: clear answers, FAQs, schema and consistent profiles',
      'Social media calendar running',
      'First monthly report and review call',
    ],
    deliverable: 'Campaigns live and your first monthly report',
  },
  {
    n: '03',
    days: 'Days 61–90',
    name: 'Momentum',
    accent: 'blue' as Accent,
    promise: 'Double down on what works.',
    text: 'Now there is real data. We move budget and effort to whatever brings customers in.',
    items: [
      'Budget shifted to the campaigns with the best cost per lead',
      'Landing page and conversion improvements',
      'Reviews coming in every week',
      'Optional AI agent for after-hours inquiries and lead follow-up',
      'Quarter review and your next 90-day plan',
    ],
    deliverable: 'A quarter review and the next 90-day plan',
  },
]

export const monthly = [
  { title: 'One report', text: 'Calls, leads, rankings, reviews and spend — in plain English, not screenshots of dashboards.' },
  { title: 'One call', text: 'A monthly call to walk through what moved, what didn’t, and what we do next.' },
  { title: 'One team', text: 'The people who build your site are the people who run your ads and SEO. Nothing gets lost between agencies.' },
  { title: 'One plan', text: 'A written 90-day roadmap, updated every quarter, so you always know what we’re working on.' },
]

export const plans = [
  {
    name: 'Launch',
    accent: 'lime' as Accent,
    for: 'For businesses that need a website that works.',
    items: ['Custom website design and build', 'SEO foundations and schema', 'Google Business Profile setup', 'Analytics and call tracking', 'Share previews for every page'],
  },
  {
    name: 'Grow',
    accent: 'pink' as Accent,
    for: 'For businesses ready to get found.',
    featured: true,
    items: ['Everything in Launch', 'Monthly SEO and AI search optimization', 'Review system and replies', 'Social media content', 'Monthly report and call'],
  },
  {
    name: 'Scale',
    accent: 'blue' as Accent,
    for: 'For businesses ready to scale.',
    items: ['Everything in Grow', 'Google Ads management', 'Landing pages and conversion testing', 'AI agent for leads and reports', 'Weekly optimization'],
  },
]

export const audiences = [
  'Home services — HVAC, plumbing, roofing, cleaning',
  'Restaurants, cafés and food brands',
  'Clinics, dental and wellness',
  'Retail and e-commerce',
  'Professional services',
  'B2B suppliers and distributors',
]

export const growthFaqs: Faq[] = [
  {
    q: 'How long until I see results?',
    a: 'Google Ads can bring leads within the first weeks. SEO compounds over months. For Tracecool, clicks from Google more than doubled in the first three months after the rebuild, and the homepage moved from page two to page one.',
  },
  {
    q: 'Do I need all six channels?',
    a: 'No. The growth audit shows which channels matter for your business and market. Some businesses need a new website and a Google profile; others need ads first. We only recommend what will pay for itself.',
  },
  {
    q: 'Do you work with businesses across the United States?',
    a: 'Yes. Revica is a fully online studio and the US is our main market. We work in English, run calls over video, and share progress in writing so you can follow along on your own schedule.',
  },
  {
    q: 'What do you need from me?',
    a: 'A kickoff call, access to your existing accounts (website, Google, social), and a quick review of drafts. We handle the rest and keep you updated every month.',
  },
  {
    q: 'What is the free growth audit?',
    a: 'A short review of your website, speed, search visibility, Google Business Profile and reviews, with the three changes we would make first. Email us your business name and website to get one.',
  },
]
