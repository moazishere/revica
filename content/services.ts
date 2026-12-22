import type { Service } from './types'

export const services: Service[] = [
  {
    slug: 'web-design',
    n: '01',
    verb: 'Design',
    name: 'Websites',
    obj: 'website',
    accent: 'blue',
    short: 'Custom, fast websites that explain what you do in seconds and make it easy to call, book or buy.',
    seoTitle: 'Website Design & Development for Small Businesses',
    metaDescription:
      'Custom website design and development for US small and medium-sized businesses. Fast, mobile-first, SEO-ready sites built from scratch — no slow templates.',
    h1: ['Websites that turn visitors', 'into customers.'],
    lede: 'Custom websites for small and medium-sized businesses — designed around how your customers decide, built to load fast on every phone, and set up to be found from day one.',
    intro: [
      'For most customers, your website is the first conversation they have with your business. If it is slow, confusing or looks out of date, they leave and call the next result on Google — usually without you ever knowing they were there.',
      'We design and build every site from scratch. No bloated themes, no plugin pile-ups. You get a site that says what you do in the first few seconds, answers the questions customers usually ask on the phone, and makes the next step — call, book, request a quote, order — obvious.',
    ],
    included: [
      { title: 'UI/UX design', text: 'Page structure, copy hierarchy and visuals designed around how your buyers actually choose — not around a template.' },
      { title: 'Mobile-first build', text: 'Hand-built in React and Next.js, tested on real phones and real networks, not just a desktop browser.' },
      { title: 'Speed and Core Web Vitals', text: 'Optimized images, fonts and code so pages load fast — a ranking factor and a conversion factor.' },
      { title: 'SEO built in', text: 'Clean URLs, titles, meta descriptions, structured data, sitemaps and share previews on every page.' },
      { title: 'Tracking that answers questions', text: 'Google Analytics 4, Search Console and call, form and click tracking, so you know what brings customers in.' },
      { title: 'Accessible by default', text: 'Built to WCAG 2.2 AA guidelines, so every customer can use your site.' },
    ],
    process: [
      { title: 'Discover', text: 'A call about your business, your customers and your competitors. We audit your current site if you have one.' },
      { title: 'Design', text: 'Structure, copy and visual design for the key pages. You review real designs, not mood boards.' },
      { title: 'Build', text: 'We build, test on phones and set up SEO, analytics and tracking.' },
      { title: 'Launch and grow', text: 'We launch, redirect old URLs so you keep your rankings, and keep improving it on a growth plan.' },
    ],
    goodFor: ['Businesses with no website yet', 'Outdated or slow WordPress and template sites', 'Sites that get visits but no calls', 'Rebrands and relaunches'],
    caseSlug: 'tracecool',
    caseNote: 'We replaced Tracecool’s slow WordPress template with a custom site — Google clicks more than doubled in three months.',
    faqs: [
      {
        q: 'Do you use website templates?',
        a: 'No. Every site is designed for the business and built from scratch. Templates look fine in a demo, but they are usually slow, generic and hard to rank — which is exactly why we rebuilt Tracecool’s WordPress site.',
      },
      {
        q: 'Can you redesign my existing website?',
        a: 'Yes. We start with an audit of your current site — speed, structure, SEO and what Google already ranks — then decide with you whether to improve it or rebuild it. When we rebuild, we redirect old URLs so you keep what already works.',
      },
      {
        q: 'Will my website work well on phones?',
        a: 'Yes. We design mobile-first, because most small-business visitors arrive on a phone, and we test on real devices before launch.',
      },
      {
        q: 'How much does a small business website cost?',
        a: 'It depends on the number of pages, features and content. We quote a fixed price for the build after a short call, so you know the full cost before we start.',
      },
    ],
  },
  {
    slug: 'apps-and-systems',
    n: '02',
    verb: 'Build',
    name: 'Apps & systems',
    obj: 'app',
    accent: 'pink',
    short: 'Web apps, catalogs, portals and internal tools that replace spreadsheets, PDFs and endless chat threads.',
    seoTitle: 'Web Apps & Business Systems for Small Businesses',
    metaDescription:
      'Custom web apps, mobile apps, product catalogs, customer portals and internal business systems for US small and medium-sized businesses.',
    h1: ['Apps and systems that', 'run the busywork.'],
    lede: 'Product catalogs, ordering and booking flows, customer portals, dashboards and internal tools — built around how your business actually runs.',
    intro: [
      'Spreadsheets, PDF price lists and long WhatsApp or text threads work — until they don’t. Orders get lost, customers ask the same questions every day, and the owner becomes the system.',
      'We build web and mobile apps that take that load off your team: a catalog customers can browse on their own, a simple way to order or book, a dashboard that shows what is happening today. Nothing you don’t need, and everything connected to the tools you already use.',
    ],
    included: [
      { title: 'Catalogs and storefronts', text: 'Browse-able product and service catalogs with clear details, so customers don’t need to ask for a PDF.' },
      { title: 'Ordering, booking and quotes', text: 'Request-a-quote, booking and ordering flows that capture the right details the first time.' },
      { title: 'Customer portals', text: 'Secure areas where customers see orders, documents, invoices or project status.' },
      { title: 'Dashboards and internal tools', text: 'Admin panels, simple CRMs and reports that replace scattered spreadsheets.' },
      { title: 'Integrations', text: 'Payments, email, SMS, WhatsApp, Google Sheets and the services you already pay for.' },
      { title: 'Web and mobile apps', text: 'Responsive web apps by default, and mobile apps when your customers need one on their home screen.' },
    ],
    process: [
      { title: 'Map the workflow', text: 'We sit with the people who do the work and map where time and orders get lost.' },
      { title: 'Prototype', text: 'Clickable screens for the key flows, tested with your team before we write production code.' },
      { title: 'Build in steps', text: 'We ship the most valuable part first, then add features in short, visible steps.' },
      { title: 'Support', text: 'Hosting, monitoring, updates and improvements on a monthly plan.' },
    ],
    goodFor: ['Selling through chat, DMs or PDF catalogs', 'Teams living in spreadsheets', 'Wholesale and B2B ordering', 'Service businesses that book appointments'],
    caseSlug: 'taiba-dates',
    caseNote: 'Taiba Dates went from sending PDF catalogs on WhatsApp to a catalog any customer can browse — no chat needed.',
    faqs: [
      {
        q: 'Do I need an app or a website?',
        a: 'Usually a fast web app is enough — it works on every phone without a download. We recommend a native mobile app only when customers will use it often or need features like push notifications.',
      },
      {
        q: 'Can you connect to the tools I already use?',
        a: 'In most cases, yes — payments, email, SMS, WhatsApp, Google Sheets and many CRMs and accounting tools have integrations we can build on.',
      },
      {
        q: 'Who owns the app and the data?',
        a: 'Your business data is yours. We agree on ownership and hosting in writing before the project starts.',
      },
    ],
  },
  {
    slug: 'seo',
    n: '03',
    verb: 'Rank',
    name: 'SEO & AI search',
    obj: 'business',
    accent: 'lime',
    short: 'Get found on Google and Google Maps — and recommended in ChatGPT, Google AI Overviews and Perplexity.',
    seoTitle: 'SEO & AI Search Optimization for Small Businesses',
    metaDescription:
      'SEO, local SEO and AI search optimization (GEO) for US small businesses. Rank on Google and Maps and get recommended by ChatGPT, Google AI Overviews and Perplexity.',
    h1: ['Get found on Google —', 'and recommended by AI.'],
    lede: 'Technical SEO, local SEO and content that brings in customers who are already looking for what you sell — now including the answers AI assistants give.',
    intro: [
      'Your customers search in more places than ever. They type into Google, check Google Maps, and increasingly ask ChatGPT, Google’s AI Overviews or Perplexity “who is the best … near me?”. If your business is not clearly described across the web, you are not in the answer.',
      'We fix the technical foundations, build pages for every service and area you cover, and structure your content so both search engines and AI assistants can understand it, trust it and cite it.',
    ],
    included: [
      { title: 'Technical SEO audit and fixes', text: 'Speed, indexing, broken and junk URLs, redirects, sitemaps and structured data.' },
      { title: 'Keyword and competitor research', text: 'What your buyers actually type in your market — and which competitors win those searches today.' },
      { title: 'Service and location pages', text: 'One strong page per service and service area, written for people first and search second.' },
      { title: 'Local SEO', text: 'Google Business Profile, Maps rankings, consistent name, address and phone across directories.' },
      { title: 'AI search optimization (GEO)', text: 'Clear answers, FAQ content, schema and consistent profiles so AI assistants can describe and recommend you.' },
      { title: 'Monthly reporting', text: 'Rankings, clicks, calls and AI-answer visibility in one plain-English report.' },
    ],
    process: [
      { title: 'Audit', text: 'Search Console, site crawl, competitors and your Google profile — what is helping and what is hurting.' },
      { title: 'Fix', text: 'Technical issues first: speed, indexing, structure and schema.' },
      { title: 'Build', text: 'Service and area pages, FAQs and content that answer real questions.' },
      { title: 'Compound', text: 'Monthly improvements, new content and reporting. SEO grows over months, not days.' },
    ],
    goodFor: ['Businesses that don’t show up on page one', 'Local service businesses', 'Sites with traffic but no leads', 'Brands that want to appear in AI answers'],
    caseSlug: 'tracecool',
    caseNote: 'Tracecool’s homepage moved from page two to page one on Google, and its visibility in Google’s AI features grew 57%.',
    faqs: [
      {
        q: 'How long does SEO take to work?',
        a: 'Technical fixes can show up within weeks; rankings and traffic usually build over several months. For Tracecool, clicks from Google more than doubled in the first three months after the rebuild.',
      },
      {
        q: 'What is AI search optimization (GEO)?',
        a: 'Generative engine optimization is making your business easy for AI assistants — ChatGPT, Google AI Overviews, Perplexity, Claude — to understand and recommend. It combines clear, factual content, structured data, FAQs and consistent profiles across the web.',
      },
      {
        q: 'Do you do local SEO for my city?',
        a: 'Yes. Local SEO covers your Google Business Profile, Maps rankings, reviews, directory listings and pages for the cities or neighborhoods you serve.',
      },
      {
        q: 'Can you guarantee a #1 ranking?',
        a: 'No honest agency can — Google decides rankings. We can guarantee the work: a technically sound site, the right pages, and clear monthly reporting on what moved.',
      },
    ],
  },
  {
    slug: 'google-ads',
    n: '04',
    verb: 'Reach',
    name: 'Google Ads',
    obj: 'customers',
    accent: 'blue',
    short: 'Search and local campaigns that put your offer in front of people ready to buy — tracked to real calls and leads.',
    seoTitle: 'Google Ads Management for Small Businesses',
    metaDescription:
      'Google Ads management for US small businesses: Search, Performance Max and Local Services Ads, landing pages and call tracking — focused on calls and leads, not clicks.',
    h1: ['Ads that bring calls,', 'not just clicks.'],
    lede: 'Google Ads campaigns built around high-intent searches, landing pages that convert, and tracking that ties every dollar to calls, forms and orders.',
    intro: [
      'SEO takes months. Google Ads can put you at the top of the page this week — if the campaign is set up well. Most small-business accounts waste budget on broad keywords, send clicks to a homepage that doesn’t convert, and never track which ads actually brought a phone call.',
      'We build campaigns around the searches that signal someone is ready to buy, send them to pages designed for that search, and report on leads and cost per lead — not impressions.',
    ],
    included: [
      { title: 'Account setup or audit', text: 'A clean account structure, or a clear audit of where your current budget goes.' },
      { title: 'Keyword and intent research', text: 'High-intent keywords, negative keywords and competitor terms for your market.' },
      { title: 'Search, Performance Max and Local Services Ads', text: 'The right campaign types for your business — including Google’s pay-per-lead Local Services Ads where eligible.' },
      { title: 'Landing pages', text: 'Fast, focused pages for each campaign, built by the same team that builds your site.' },
      { title: 'Conversion and call tracking', text: 'Calls, forms, bookings and orders tracked back to the ad and keyword that drove them.' },
      { title: 'Ongoing optimization', text: 'Bids, ads and budgets tuned continuously, with a plain-English monthly report.' },
    ],
    process: [
      { title: 'Research', text: 'Your offer, margins, service area and what competitors bid on.' },
      { title: 'Build', text: 'Campaigns, ads, landing pages and tracking — set up before any budget is spent.' },
      { title: 'Launch', text: 'Start focused, measure cost per lead, cut what doesn’t work.' },
      { title: 'Scale', text: 'Move budget to the campaigns that bring customers.' },
    ],
    goodFor: ['Businesses that need leads now', 'Seasonal and local services', 'New launches and new locations', 'Accounts spending without clear results'],
    caseSlug: 'tracecool',
    caseNote: 'For Tracecool we paired the new site with targeted Google Ads for high-intent HVAC searches in Lebanon.',
    faqs: [
      {
        q: 'How much should a small business spend on Google Ads?',
        a: 'It depends on your market and how much a customer is worth to you. We recommend a starting budget after researching your keywords and competitors, then adjust based on real cost per lead.',
      },
      {
        q: 'Do you pay for the ads?',
        a: 'Ad spend is paid by you, directly to Google, from your own account. Our management fee is separate, so you always see exactly what Google charges.',
      },
      {
        q: 'What are Local Services Ads?',
        a: 'Google’s pay-per-lead ads for local service businesses such as HVAC, plumbing and cleaning. They appear above regular ads with a “Google Guaranteed” or “Google Screened” badge where available.',
      },
    ],
  },
  {
    slug: 'social-media',
    n: '05',
    verb: 'Engage',
    name: 'Social media',
    obj: 'audience',
    accent: 'pink',
    short: 'Content, design and community management that keep your brand visible, trusted and top of mind.',
    seoTitle: 'Social Media Marketing for Small Businesses',
    metaDescription:
      'Social media management for US small businesses: content strategy, design, short-form video, community management and reporting on Instagram, Facebook, LinkedIn and TikTok.',
    h1: ['Social media that keeps you', 'top of mind.'],
    lede: 'A steady flow of on-brand content and real conversations — so when someone needs what you sell, they already know your name.',
    intro: [
      'Most people won’t buy the first time they see you. Social media is how you stay in front of them until they are ready — and how they check whether you are real, active and trusted before they call.',
      'We plan, design and publish content that fits your brand and your platforms, answer comments and messages, and connect social to your website and Google profile so attention turns into customers.',
    ],
    included: [
      { title: 'Strategy and content pillars', text: 'What to post, where, and why — built around your customers and your offers.' },
      { title: 'Monthly content calendar', text: 'Planned posts, carousels and short videos you approve in advance.' },
      { title: 'Design and editing', text: 'On-brand graphics, carousels and short-form video edits.' },
      { title: 'Community management', text: 'Replies to comments and messages so no customer question goes unanswered.' },
      { title: 'Platforms', text: 'Instagram, Facebook, LinkedIn, TikTok and Google Business Profile posts.' },
      { title: 'Reporting', text: 'Reach, engagement, clicks and inquiries — what is working, every month.' },
    ],
    process: [
      { title: 'Brand and audience', text: 'Your voice, your customers and the competitors they also follow.' },
      { title: 'Plan', text: 'Content pillars and a monthly calendar.' },
      { title: 'Create and publish', text: 'Design, captions, scheduling and community replies.' },
      { title: 'Learn', text: 'Monthly review — more of what works, less of what doesn’t.' },
    ],
    goodFor: ['Brands posting irregularly or not at all', 'Owners with no time to create content', 'Launches and promotions', 'Businesses customers check on Instagram before buying'],
    faqs: [
      {
        q: 'Which social platforms should my business be on?',
        a: 'Where your customers already spend time. For most local and consumer brands that means Instagram and Facebook; for B2B, LinkedIn. We would rather do two platforms well than five badly.',
      },
      {
        q: 'Do I approve posts before they go live?',
        a: 'Yes. You see the monthly calendar and the content before anything is published.',
      },
    ],
  },
  {
    slug: 'ai-systems',
    n: '06',
    verb: 'Automate',
    name: 'AI systems',
    obj: 'busywork',
    accent: 'lime',
    short: 'Operations assistants, AI that answers from your own documents, and custom AI apps, starting with one workflow.',
    seoTitle: 'AI Systems, RAG & Custom AI Apps for US Businesses',
    metaDescription:
      'AI operations assistants, RAG and custom AI apps for US businesses. Start with one workflow, connected to the tools and documents your team already uses.',
    h1: ['AI that fits', 'how your team works.'],
    lede: 'For businesses that already have customers and need help keeping up with them. We build AI systems around your procedures, your documents and your tools, starting with one workflow instead of a major software project.',
    intro: [
      'Growth creates admin. Requests arrive by phone, form, text and email. Someone has to read them, collect the details, tell the right person and check that it was done.',
      'We build AI systems that take on that coordination: they organize what comes in, find answers in your own documents and show what is still open. Your staff stay in charge of the decisions and the customer relationships.',
    ],
    included: [
      { title: 'Operations assistants', text: 'Turn incoming requests into clear summaries, flag the urgent ones and notify the right person.' },
      { title: 'RAG: answers from your documents', text: 'Your team asks a question in plain English and gets an answer from your manuals, policies and files, with the source shown.' },
      { title: 'Custom AI apps', text: 'Internal tools and customer-facing apps built around a job that off-the-shelf software does not cover.' },
      { title: 'Customer chat and SMS agents', text: 'Answer common questions, collect details and pass the conversation to a person when it matters.' },
      { title: 'Reports and overviews', text: 'What came in, who has it and what is still waiting, summarized for managers in plain English.' },
      { title: 'Guardrails and handoff', text: 'Clear limits on what the AI can see, say and do, with a person approving anything sensitive.' },
    ],
    process: [
      { title: 'Pick one workflow', text: 'We choose one repetitive process that costs your team time today, and agree on what better looks like.' },
      { title: 'Connect what it needs', text: 'We connect the tools and documents that workflow uses, read-only where possible.' },
      { title: 'Test with your team', text: 'Real requests and edge cases, checked by the people who do the work, before anything goes live.' },
      { title: 'Go live, then decide', text: 'You see how the first workflow performs before choosing whether to add another.' },
    ],
    goodFor: ['Teams handling many incoming requests', 'Companies with knowledge buried in documents', 'Managers who chase status updates', 'Operations that run after hours'],
    faqs: [
      {
        q: 'What is RAG?',
        a: 'RAG stands for retrieval-augmented generation. In plain words, it is AI that looks up the answer in your own documents before it replies, and can show you where the answer came from. It is useful when your team keeps searching through manuals, policies, contracts or past jobs.',
      },
      {
        q: 'Do we need to replace the software we already use?',
        a: 'Usually not. We look at the tools you have first and connect to them where they allow it. If a tool cannot be connected, we tell you before you commit to anything.',
      },
      {
        q: 'How long does a first version take?',
        a: 'It depends on the workflow and the systems it connects to. We keep the first version to one workflow so your team can try it early, and we give you a timeline once we have seen your setup.',
      },
      {
        q: 'Will AI replace my staff?',
        a: 'That is not what we build it for. The system handles sorting, summarizing and reminding. Your team makes the decisions and talks to the customers.',
      },
      {
        q: 'Can AI make mistakes?',
        a: 'Yes, so we design for it. We test with your real cases, show sources where possible, limit what the system can do alone and keep a person in the loop for anything sensitive.',
      },
      {
        q: 'What happens to our business data?',
        a: 'We agree in writing on what the system can access before we build, give it the minimum it needs and use read-only access wherever possible.',
      },
    ],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
