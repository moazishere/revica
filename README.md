# Revica — website

Next.js 16 (App Router, TypeScript). Every page is pre-rendered to static HTML, so Google and AI crawlers read the full content without running JavaScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Where things live

| What | File |
|---|---|
| Facts about Revica (email, Instagram, one-line summary) | `lib/site.ts` |
| Services (6 pages) | `content/services.ts` |
| Case studies (Tracecool, Taiba Dates) | `content/work.ts` |
| Growth plan: 90-day phases, channels, plans | `content/growth.ts` |
| Home page FAQ | `content/faqs.ts` |
| Styles | `app/globals.css` |
| Share images (OG) for every page | `app/**/opengraph-image.tsx` → `lib/og.tsx` |
| Structured data (JSON-LD) | `lib/schema.ts` |
| `robots.txt`, `sitemap.xml`, `llms.txt`, manifest | `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/manifest.ts` |

The hero video is our own 3D scene: `video/hero.py` (Blender) renders the frames, `video/composite.py` adds the halftone, and ffmpeg encodes them to `public/video/`.

Add a case study or service by adding an entry to the content file: the page, sitemap, llms.txt, JSON-LD and share image are generated from it.

The old single-file site is kept in `legacy-html/`.

## Deploy

Vercel works out of the box. Set `NEXT_PUBLIC_SITE_URL` if the domain is not `https://www.revicatech.com`.

## After launch (outside the code)

1. Google Search Console + Bing Webmaster Tools: verify the domain, submit `/sitemap.xml`. (Bing feeds ChatGPT search.)
2. Use the exact one-line summary from `lib/site.ts` in the Instagram bio, Google Business Profile, LinkedIn and directories (Clutch, UpCity, DesignRush). AI assistants trust businesses described the same way everywhere.
3. Ask Tracecool and Taiba for a short quote and a Google / Clutch review.
4. Test share previews: opengraph.xyz, LinkedIn Post Inspector, and by sending a link in WhatsApp.
